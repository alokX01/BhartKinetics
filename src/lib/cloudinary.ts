import { v2 as cloudinary } from 'cloudinary';

function cleanEnv(value?: string): string {
  return (value || '').trim().replace(/^['"]|['"]$/g, '');
}

function resolveEnv(value?: string): string {
  const cleaned = cleanEnv(value);
  if (cleaned.startsWith('$')) {
    return cleanEnv(process.env[cleaned.slice(1)]);
  }
  return cleaned;
}

function parseCloudinaryUrl(urlValue: string): {
  cloudName?: string;
  apiKey?: string;
  apiSecret?: string;
} {
  try {
    const parsed = new URL(urlValue);
    if (parsed.protocol !== 'cloudinary:') return {};
    return {
      cloudName: cleanEnv(parsed.hostname),
      apiKey: cleanEnv(decodeURIComponent(parsed.username)),
      apiSecret: cleanEnv(decodeURIComponent(parsed.password)),
    };
  } catch {
    return {};
  }
}

const parsedFromUrl = parseCloudinaryUrl(resolveEnv(process.env.CLOUDINARY_URL));
const cloudName =
  resolveEnv(process.env.CLOUDINARY_CLOUD_NAME) ||
  parsedFromUrl.cloudName ||
  resolveEnv(process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME);
const apiKey = resolveEnv(process.env.CLOUDINARY_API_KEY) || parsedFromUrl.apiKey;
const apiSecret = resolveEnv(process.env.CLOUDINARY_API_SECRET) || parsedFromUrl.apiSecret;

if (!cloudName || !apiKey || !apiSecret) {
  throw new Error(
    'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET (or CLOUDINARY_URL).'
  );
}

// Configure Cloudinary with environment variables only - no hardcoded keys
cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
  secure: true,
});

export const uploadImageToCloudinary = async (
  fileBuffer: Buffer,
  folder: string = 'civicConnect'
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        transformation: [
          { width: 1200, height: 900, crop: 'limit' },
          { quality: 'auto', fetch_format: 'auto' },
        ],
      },
      (error, result) => {
        if (error) {
          console.error('Cloudinary upload error:', error);
          reject(error);
        } else if (result) {
          resolve(result.secure_url);
        } else {
          reject(new Error('Unknown error during upload'));
        }
      }
    );
    uploadStream.end(fileBuffer);
  });
};

export default cloudinary;
