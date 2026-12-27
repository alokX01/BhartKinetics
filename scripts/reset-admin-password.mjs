import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

function getArg(name) {
  const key = `--${name}`;
  const idx = process.argv.indexOf(key);
  if (idx === -1) return null;
  const value = process.argv[idx + 1];
  if (!value || value.startsWith('--')) return null;
  return value;
}

function hasFlag(name) {
  return process.argv.includes(`--${name}`);
}

function printUsage() {
  console.log(`
Usage:
  node --env-file=.env.local scripts/reset-admin-password.mjs --email <email> [--password <new-password>] [--promote] [--create] [--name "<display-name>"]

Examples:
  node --env-file=.env.local scripts/reset-admin-password.mjs --email admin@bharat.com --password "NewStrongPass123!"
  node --env-file=.env.local scripts/reset-admin-password.mjs --email admin@bharat.com --name "Bharat Kinetic Admin" --promote
  node --env-file=.env.local scripts/reset-admin-password.mjs --email admin@bharat.com --password "NewStrongPass123!" --promote
  node --env-file=.env.local scripts/reset-admin-password.mjs --email admin@bharat.com --password "NewStrongPass123!" --create --name "Platform Admin"

Notes:
  --promote : If user exists with non-admin role, convert to ADMIN.
  --create  : If user does not exist, create ADMIN user.
  --password is optional for existing users (details/role update only).
`);
}

async function main() {
  if (hasFlag('help') || hasFlag('h')) {
    printUsage();
    process.exit(0);
  }

  const emailInput = getArg('email');
  const password = getArg('password');
  const nameInput = getArg('name');
  const promote = hasFlag('promote');
  const createIfMissing = hasFlag('create');

  if (!emailInput) {
    console.error('Error: --email is required.');
    printUsage();
    process.exit(1);
  }

  if (password && password.length < 8) {
    console.error('Error: Password must be at least 8 characters.');
    process.exit(1);
  }

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.error('Error: MONGODB_URI is missing. Use --env-file=.env.local or export env vars first.');
    process.exit(1);
  }

  const email = emailInput.trim().toLowerCase();
  const displayName = (nameInput || 'Platform Admin').trim();

  const UserSchema = new mongoose.Schema(
    {
      name: { type: String, required: true },
      email: { type: String, required: true, unique: true },
      password: { type: String, required: true },
      role: { type: String, enum: ['CITIZEN', 'NGO', 'ADMIN'], required: true },
      points: { type: Number, default: 0 },
      badges: [{ type: String }],
      isVerified: { type: Boolean, default: false },
      serviceAreas: [{ type: String }],
      googleId: { type: String },
      avatar: { type: String },
    },
    { timestamps: true }
  );

  const User =
    mongoose.models.PasswordResetUser ||
    mongoose.model('PasswordResetUser', UserSchema, 'users');

  await mongoose.connect(mongoUri);

  try {
    const user = await User.findOne({ email });
    const hasPassword = Boolean(password);
    const finalPassword =
      password ||
      (createIfMissing
        ? `Temp@${crypto.randomBytes(6).toString('hex')}`
        : null);
    const hashedPassword = finalPassword ? await bcrypt.hash(finalPassword, 10) : null;

    if (!user) {
      if (!createIfMissing) {
        console.error(`Error: No user found for ${email}. Use --create to create a new ADMIN user.`);
        process.exit(1);
      }

      const created = await User.create({
        name: displayName,
        email,
        password: hashedPassword,
        role: 'ADMIN',
        points: 0,
        badges: [],
      });

      console.log(`Success: Created ADMIN user ${created.email}.`);
      if (!hasPassword && finalPassword) {
        console.log(`Temporary password generated: ${finalPassword}`);
        console.log('Please reset it immediately after first login.');
      }
      process.exit(0);
    }

    if (user.role !== 'ADMIN') {
      if (!promote) {
        console.error(
          `Error: ${email} currently has role ${user.role}. Re-run with --promote to convert this account to ADMIN.`
        );
        process.exit(1);
      }
      user.role = 'ADMIN';
    }

    if (hashedPassword) {
      user.password = hashedPassword;
    }
    if (nameInput && nameInput.trim()) {
      user.name = displayName;
    }
    await user.save();

    if (hasPassword) {
      console.log(`Success: Admin details and password updated for ${email}.`);
    } else {
      console.log(`Success: Admin details updated for ${email}. Password unchanged.`);
    }
    process.exit(0);
  } finally {
    await mongoose.disconnect();
  }
}

main().catch((error) => {
  console.error('Fatal error:', error instanceof Error ? error.message : error);
  process.exit(1);
});
