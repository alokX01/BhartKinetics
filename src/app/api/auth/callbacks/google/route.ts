import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { signToken } from '@/lib/auth';
import { getGoogleTokens, getGoogleUser } from '@/lib/google-oauth';

/**
 * GET /api/auth/callbacks/google
 *
 * Google redirects here after user consents.
 * Flow:
 *  1. Exchange ?code= for Google tokens
 *  2. Fetch user profile from Google
 *  3. Find or create user in MongoDB (no password needed for OAuth)
 *  4. Issue our own JWT token
 *  5. Set cookie and redirect to the appropriate dashboard
 */
export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const code = searchParams.get('code');
        const stateParam = searchParams.get('state');
        const errorParam = searchParams.get('error');

        // User denied access or Google returned an error
        if (errorParam || !code) {
            console.error('Google OAuth denied or failed:', errorParam);
            return NextResponse.redirect(new URL('/login?error=access_denied', req.url));
        }

        // Decode role from state (strict: must be CITIZEN or NGO)
        if (!stateParam) {
            return NextResponse.redirect(new URL('/login?error=invalid_role', req.url));
        }

        let role: 'CITIZEN' | 'NGO' | null = null;
        try {
            const stateData = JSON.parse(Buffer.from(stateParam, 'base64url').toString());
            if (stateData.role && ['CITIZEN', 'NGO'].includes(stateData.role)) {
                role = stateData.role as 'CITIZEN' | 'NGO';
            }
        } catch {
            role = null;
        }

        if (!role) {
            return NextResponse.redirect(new URL('/login?error=invalid_role', req.url));
        }

        // Step 1: Exchange code for tokens
        const tokens = await getGoogleTokens(code);

        // Step 2: Fetch Google user profile
        const googleUser = await getGoogleUser(tokens.access_token);

        if (!googleUser.email || !googleUser.verified_email) {
            return NextResponse.redirect(new URL('/login?error=unverified_email', req.url));
        }

        // Step 3: Find or create user in MongoDB
        await connectDB();

        let user = await User.findOne({ email: googleUser.email.toLowerCase() });

        if (!user) {
            // New user — create account with Google profile
            user = await User.create({
                name: googleUser.name,
                email: googleUser.email.toLowerCase(),
                role,
                googleId: googleUser.id,
                avatar: googleUser.picture,
                points: 0,
                badges: [],
            });
        } else {
            if (user.role !== role) {
                return NextResponse.redirect(new URL(`/login?error=role_mismatch&role=${user.role}`, req.url));
            }

            // Existing user — update avatar if they don't have one
            if (!user.get('avatar') && googleUser.picture) {
                user.set('avatar', googleUser.picture);
                await user.save();
            }
        }

        // Step 4: Issue our JWT token (same system as email/password login)
        const token = signToken({
            id: String(user._id),
            role: user.role,
        });

        // Step 5: Set httpOnly cookie and redirect to dashboard
        const dashboardPath = user.role === 'ADMIN'
            ? '/dashboard/admin'
            : user.role === 'NGO'
                ? '/dashboard/ngo'
                : '/dashboard/citizen';

        const response = NextResponse.redirect(new URL(dashboardPath, req.url));

        response.cookies.set({
            name: 'token',
            value: token,
            httpOnly: true,
            path: '/',
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7, // 7 days
        });

        return response;

    } catch (error) {
        console.error('Google OAuth Callback Error:', error);
        return NextResponse.redirect(new URL('/login?error=oauth_failed', req.url));
    }
}
