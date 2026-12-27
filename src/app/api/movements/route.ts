import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Movement from '@/models/Movement';
import User from '@/models/User';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
    try {
        await connectDB();
        const movements = await Movement.find({}).populate('ngoId', 'name').sort({ date: 1 });
        return NextResponse.json({ movements }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const userPayload: any = getUserFromRequest(req);
        if (!userPayload || userPayload.role !== 'NGO') {
            return NextResponse.json({ message: 'Unauthorized. Only NGOs can create movements.' }, { status: 401 });
        }

        await connectDB();
        const ngoUser = await User.findById(userPayload.id).select('isVerified');
        if (!ngoUser || !ngoUser.isVerified) {
            return NextResponse.json({ message: 'NGO must be verified by admin before creating movements.' }, { status: 403 });
        }

        const body = await req.json();
        const { title, description, date, location } = body;

        if (!title || !description || !date || !location) {
            return NextResponse.json({ message: 'All fields are required' }, { status: 400 });
        }

        const movement = await Movement.create({
            title,
            description,
            ngoId: userPayload.id,
            date: new Date(date),
            location,
            status: 'UPCOMING'
        });

        return NextResponse.json({ message: 'Movement created successfully', movement }, { status: 201 });

    } catch (error: any) {
        return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
    }
}
