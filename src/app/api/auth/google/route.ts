import { NextResponse } from 'next/server';
import { getGoogleAuthURL } from '@/lib/google-oauth';

/**
 * GET /api/auth/google
 *
 * Redirects the user to Google's OAuth consent screen.
 * Accepts an optional ?role= query param (CITIZEN/NGO) to pass through
 * so we know what role to assign after Google callback.
 */
export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const requestedRole = (searchParams.get('role') || '').toUpperCase();
        if (!requestedRole || !['CITIZEN', 'NGO'].includes(requestedRole)) {
            return NextResponse.redirect(new URL('/login?error=invalid_role', req.url));
        }
        const role = requestedRole as 'CITIZEN' | 'NGO';

        // Encode role in the state param so we get it back in the callback
        const state = Buffer.from(JSON.stringify({ role })).toString('base64url');
        const googleURL = getGoogleAuthURL(state);

        return NextResponse.redirect(googleURL);
    } catch (error) {
        console.error('Google OAuth Init Error:', error);
        return NextResponse.redirect(new URL('/login?error=oauth_init_failed', req.url));
    }
}
