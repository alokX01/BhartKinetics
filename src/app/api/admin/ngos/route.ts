import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
    try {
        const userPayload: any = getUserFromRequest(req);
        if (!userPayload || userPayload.role !== 'ADMIN') {
            return NextResponse.json({ error: 'Unauthorized. Admins only.' }, { status: 401 });
        }

        await connectDB();

        const ngos = await User.find({ role: 'NGO' }).select('-password').sort({ createdAt: -1 });

        return NextResponse.json({ ngos }, { status: 200 });

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('Admin NGO List Error:', message);
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
