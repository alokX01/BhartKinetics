# Bharat Kinetic

Bharat Kinetic is a civic engagement platform for reporting neighborhood issues, coordinating NGO response, and making community impact visible. Citizens can report issues with location and photo evidence; NGOs can take responsibility for reports and document their resolution; administrators oversee NGO verification and platform activity.

## What the platform does

### Citizens

- Register with an email and password or use Google sign-in.
- Report a civic issue with a category, description, address, map coordinates, and a photo.
- Track reports through `PENDING`, `ACCEPTED`, and `RESOLVED` states.
- Earn civic points for submitting reports.
- View resolved work in the public impact feed and appreciate completed actions.

### NGOs

- Register an organization account with service areas.
- Review pending reports and accept work.
- Submit resolution details and an after photo when an issue is fixed.
- Access movement endpoints after an administrator verifies the organization.

New NGO accounts start unverified. Administrators can approve or revoke verification.

### Administrators

- Review platform activity, users, complaints, and NGO accounts.
- Verify or revoke NGO status.
- Use the included command-line helper to create an initial administrator or update an existing account.

### Public impact page

The impact page shows resolved complaints and lets visitors appreciate completed work. The leaderboard and movement cards currently contain sample values in the UI; movement list, create, and join API endpoints are implemented separately.

## Main pages

| Path | Description |
| --- | --- |
| `/` | Public landing page |
| `/register` | Citizen or NGO registration |
| `/login` | Email/password or Google login for citizens and NGOs; admin uses email/password |
| `/dashboard/citizen` | Citizen report history and issue reporting |
| `/dashboard/ngo` | NGO complaint queue and resolution workflow |
| `/dashboard/admin` | Platform overview, users, complaints, and NGO verification |
| `/impact` | Public resolved-issue feed, appreciation, leaderboard, and movement showcase |

## Technology

- Next.js 16 App Router and React 19
- TypeScript
- Tailwind CSS 4
- MongoDB with Mongoose
- JWT cookie sessions and bcrypt password hashing
- Google OAuth 2.0 for citizen and NGO sign-in
- Cloudinary for complaint evidence images
- Framer Motion and Lucide icons

## Getting started

### Requirements

- Node.js and npm
- A MongoDB database
- A Cloudinary account for complaint image uploads
- Google OAuth credentials if Google sign-in is required

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create `.env.local` in the project root. This file is ignored by Git; keep the values private.

```dotenv
# MongoDB connection string
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>

# Use a unique, strong value. Required in production.
JWT_SECRET=<long-random-secret>

# Cloudinary credentials used for issue photos
CLOUDINARY_CLOUD_NAME=<cloud-name>
CLOUDINARY_API_KEY=<api-key>
CLOUDINARY_API_SECRET=<api-secret>

# Google sign-in (optional)
GOOGLE_CLIENT_ID=<google-oauth-client-id>
GOOGLE_CLIENT_SECRET=<google-oauth-client-secret>
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/callbacks/google
```

You can use `CLOUDINARY_URL` instead of the three separate Cloudinary variables. For Google sign-in, add the redirect URI to the Google OAuth client's authorized redirect URIs. In production, set `GOOGLE_REDIRECT_URI` to the deployed callback URL, for example `https://your-domain.example/api/auth/callbacks/google`.

### Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server after a build |
| `npm run lint` | Run ESLint |
| `npm run admin:reset -- --email <email> ...` | Create an admin or update an account's role/password |

### Create or update an administrator

The registration API does not allow self-registration as an administrator. Use the local admin helper with `.env.local` configured:

```bash
# Create an administrator account if it does not already exist
npm run admin:reset -- --email admin@example.com --password "<strong-password>" --create --name "Platform Admin"

# Promote an existing account and set its password
npm run admin:reset -- --email admin@example.com --password "<strong-password>" --promote
```

The helper also supports updating an existing administrator's password without `--promote`. Keep passwords and database credentials out of source control.

## API overview

All endpoints are implemented as Next.js route handlers under `src/app/api`. Protected routes use the JWT stored in the `token` cookie.

| Method | Endpoint | Access and purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register a citizen or NGO; admin registration is blocked |
| `POST` | `/api/auth/login` | Sign in with email and password |
| `POST` | `/api/auth/logout` | Clear the session cookie |
| `GET` | `/api/auth/me` | Return the current signed-in user |
| `GET` | `/api/auth/google?role=CITIZEN` | Start Google OAuth for a citizen or NGO |
| `GET` | `/api/auth/callbacks/google` | Complete Google OAuth and establish a session |
| `GET` | `/api/complaints` | Return reports scoped to the current role; `?public=true` returns resolved reports |
| `POST` | `/api/complaints` | Citizen creates a report with multipart form data and an image up to 10 MB |
| `POST` | `/api/complaints/:id/pick` | NGO accepts a report |
| `POST` | `/api/complaints/:id/resolve` | NGO submits resolution information and evidence |
| `POST` | `/api/complaints/:id/appreciate` | Increase appreciation for a completed report |
| `GET` | `/api/movements` | List community movements |
| `POST` | `/api/movements` | Verified NGO creates a movement |
| `POST` | `/api/movements/:id/join` | Signed-in user joins a movement |
| `GET` | `/api/notifications` | Read the current user's notifications |
| `PATCH` | `/api/notifications` | Update notification read state |
| `GET` | `/api/admin/users` | Admin-only user listing |
| `GET` | `/api/admin/ngos` | Admin-only NGO listing |
| `POST` | `/api/admin/ngos/:id/verify` | Admin approves or revokes NGO verification |

Complaint creation expects `category`, `title`, `description`, `lat`, `lng`, `address`, and `beforeImage` in `FormData`. Supported categories include garbage, potholes, water logging, pollution, streetlights, and other issues.

## Data model

- **User** — identity, role, password or Google identity, NGO verification/service areas, civic points, and joined movements.
- **Complaint** — citizen, optional assigned NGO, category, description, location, before/after image URLs, status, and appreciation count.
- **Movement** — title, description, organizer NGO, date, location, status, and participants.
- **Notification** — user, message, type, read state, and optional related record.
- **Comment** — user-authored text associated with a complaint.

## Project layout

```text
src/
  app/              Pages, layouts, and API route handlers
  components/ui/    Shared UI components
  lib/              Database, authentication, OAuth, and image upload helpers
  models/           Mongoose schemas
scripts/            Local administrator maintenance helper
public/             Static assets
```

## Deployment notes

Set the same environment variables in the hosting provider, use a production-strength `JWT_SECRET`, and configure the MongoDB network access rules for the deployed host. Configure Cloudinary for complaint evidence and add the deployed Google callback URL to the OAuth client when Google sign-in is enabled. Never commit `.env.local` or production credentials.
