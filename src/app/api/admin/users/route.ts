import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
    try {
        const userPayload: any = getUserFromRequest(req);
        if (!userPayload || userPayload.role !== 'ADMIN') {
            return NextResponse.json({ message: 'Unauthorized. Admins only.' }, { status: 401 });
        }

        await connectDB();
        
        const { searchParams } = new URL(req.url);
        const role = searchParams.get('role'); // CITIZEN or NGO

        const query: any = {};
        if (role) {
            query.role = role;
        }

        const users = await User.find(query).select('-password').sort({ createdAt: -1 });

        return NextResponse.json({ users }, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
    }
}
