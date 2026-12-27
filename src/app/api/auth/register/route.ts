import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const body = await req.json();
        const { name, email, password, role, phone, serviceAreas } = body;

        if (!name || !email || !password) {
            return NextResponse.json(
                { error: 'Name, email, and password are required' },
                { status: 400 }
            );
        }

        if (typeof password !== 'string' || password.length < 8) {
            return NextResponse.json(
                { error: 'Password must be at least 8 characters long' },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: 'Please enter a valid email address' },
                { status: 400 }
            );
        }

        // Check if user exists
        const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
        if (existingUser) {
            return NextResponse.json(
                { error: `Account with this email already exists as ${existingUser.role}` },
                { status: 409 }
            );
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const requestedRole = String(role || '').trim().toUpperCase();
        if (!requestedRole || !['CITIZEN', 'NGO', 'ADMIN'].includes(requestedRole)) {
            return NextResponse.json(
                { error: 'Invalid role selected' },
                { status: 400 }
            );
        }

        if (requestedRole === 'ADMIN') {
            return NextResponse.json(
                { error: 'Admin accounts cannot be self-registered.' },
                { status: 403 }
            );
        }

        const normalizedRole = requestedRole as 'CITIZEN' | 'NGO';

        // Create user
        const userData: Record<string, unknown> = {
            name: name.trim(),
            email: email.toLowerCase().trim(),
            phone: phone || undefined,
            password: hashedPassword,
            role: normalizedRole,
        };

        if (userData.role === 'NGO' && serviceAreas) {
            userData.serviceAreas = serviceAreas;
            userData.isVerified = false;
        }

        const user = await User.create(userData);

        return NextResponse.json(
            {
                message: 'Registration successful! You can now log in.',
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            },
            { status: 201 }
        );

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('Registration Error:', message);
        return NextResponse.json(
            { error: 'Server error during registration' },
            { status: 500 }
        );
    }
}
