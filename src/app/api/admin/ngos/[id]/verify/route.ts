import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { getUserFromRequest } from '@/lib/auth';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userPayload: any = getUserFromRequest(req);
        if (!userPayload || userPayload.role !== 'ADMIN') {
            return NextResponse.json({ error: 'Unauthorized. Admins only.' }, { status: 401 });
        }

        await connectDB();
        const { id } = await params;

        const body = await req.json();
        const { isVerified } = body;

        const ngo = await User.findOneAndUpdate(
            { _id: id, role: 'NGO' },
            { isVerified: !!isVerified },
            { new: true }
        ).select('-password');

        if (!ngo) {
            return NextResponse.json({ error: 'NGO not found' }, { status: 404 });
        }

        return NextResponse.json({ message: `NGO ${isVerified ? 'verified' : 'unverified'} successfully`, ngo }, { status: 200 });

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('NGO Verify Error:', message);
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
