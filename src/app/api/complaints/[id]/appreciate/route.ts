import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Complaint from '@/models/Complaint';
import { getUserFromRequest } from '@/lib/auth';
export async function POST(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const userPayload: any = getUserFromRequest(req);
        // Even an unauthenticated user could appreciate (MVP simplification), 
        // but typically to prevent spam, we require auth.
        if (!userPayload) {
            return NextResponse.json({ message: 'Please login to appreciate' }, { status: 401 });
        }
        //connect to database
        await connectDB();
        const { id } = await params;
        const complaintId = id;

        // In a production app, we would track WHICH user appreciated to prevent duplicates.
        // For the MVP, we just increment the counter to fulfill the "Appreciate button" feature easily.
        const complaint = await Complaint.findByIdAndUpdate(
            complaintId,
            { $inc: { appreciationCount: 1 } },
            { new: true }
        );

        if (!complaint) {
            return NextResponse.json({ message: 'Complaint not found' }, { status: 404 });
        }

        return NextResponse.json({
            message: 'Appreciation recorded!',
            appreciationCount: complaint.appreciationCount
        }, { status: 200 });

    } catch (error: any) {
        console.error('Appreciation Error:', error);
        return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
    }
}
