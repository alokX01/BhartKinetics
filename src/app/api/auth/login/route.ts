import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { signToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const body = await req.json();
        const { email, password, requestedRole } = body;

        if (!email || !password) {
            return NextResponse.json(
                { error: 'Email and password are required' },
                { status: 400 }
            );
        }

        const normalizedRequestedRole = requestedRole
            ? String(requestedRole).trim().toUpperCase()
            : '';

        if (!normalizedRequestedRole) {
            return NextResponse.json(
                { error: 'Please select login portal (Citizen, NGO, or Admin).' },
                { status: 400 }
            );
        }

        if (!['CITIZEN', 'NGO', 'ADMIN'].includes(normalizedRequestedRole)) {
            return NextResponse.json(
                { error: 'Invalid role selected for login' },
                { status: 400 }
            );
        }

        // Find user by email
        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user || !user.password) {
            return NextResponse.json(
                { error: 'Invalid email or password' },
                { status: 401 }
            );
        }

        // Verify password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return NextResponse.json(
                { error: 'Invalid email or password' },
                { status: 401 }
            );
        }

        if (user.role !== normalizedRequestedRole) {
            return NextResponse.json(
                { error: `This account is registered as ${user.role}. Please choose ${user.role} portal.` },
                { status: 403 }
            );
        }

        // Create token
        const token = signToken({
            id: String(user._id),
            role: user.role,
        });

        const redirectTo = user.role === 'ADMIN'
            ? '/dashboard/admin'
            : user.role === 'NGO'
                ? '/dashboard/ngo'
                : '/dashboard/citizen';

        // Set cookie & return response
        const response = NextResponse.json(
            {
                message: 'Login successful',
                redirectTo,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    points: user.points,
                }
            },
            { status: 200 }
        );

        response.cookies.set({
            name: 'token',
            value: token,
            httpOnly: true,
            path: '/',
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7,
        });
        response.headers.set('Cache-Control', 'no-store');

        return response;

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('Login Error:', message);
        return NextResponse.json(
            { error: 'Server error during login' },
            { status: 500 }
        );
    }
}
