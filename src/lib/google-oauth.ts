/**
 * Google OAuth 2.0 Utility
 * 
 * Manual implementation — no third-party auth libraries needed.
 * Integrates with existing custom JWT auth system.
 * 
 * Flow:
 * 1. User clicks "Continue with Google" → redirect to Google consent screen
 * 2. Google redirects to /api/auth/callbacks/google with ?code=...
 * 3. We exchange code for tokens → get user profile from Google
 * 4. We find/create user in MongoDB → issue our own JWT
 */

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID!;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET!;
const GOOGLE_REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI!;

/**
 * Build the Google OAuth consent URL
 * Includes email + profile scopes
 */
export function getGoogleAuthURL(state?: string): string {
    const params = new URLSearchParams({
        client_id: GOOGLE_CLIENT_ID,
        redirect_uri: GOOGLE_REDIRECT_URI,
        response_type: 'code',
        scope: [
            'https://www.googleapis.com/auth/userinfo.email',
            'https://www.googleapis.com/auth/userinfo.profile',
        ].join(' '),
        access_type: 'offline',
        prompt: 'consent',
        ...(state && { state }),
    });

    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

/**
 * Exchange authorization code for Google tokens
 */
export async function getGoogleTokens(code: string): Promise<{
    access_token: string;
    id_token: string;
    refresh_token?: string;
}> {
    const response = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            code,
            client_id: GOOGLE_CLIENT_ID,
            client_secret: GOOGLE_CLIENT_SECRET,
            redirect_uri: GOOGLE_REDIRECT_URI,
            grant_type: 'authorization_code',
        }),
    });

    if (!response.ok) {
        const error = await response.text();
        console.error('Google token exchange failed:', error);
        throw new Error('Failed to exchange Google authorization code');
    }

    return response.json();
}

/**
 * Fetch the user's Google profile using their access token
 */
export async function getGoogleUser(accessToken: string): Promise<{
    id: string;
    email: string;
    verified_email: boolean;
    name: string;
    given_name: string;
    family_name?: string;
    picture: string;
}> {
    const response = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
        headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!response.ok) {
        throw new Error('Failed to fetch Google user profile');
    }

    return response.json();
}
