import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Complaint from '@/models/Complaint';
import Notification from '@/models/Notification';
import User from '@/models/User';
import { getUserFromRequest } from '@/lib/auth';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userPayload: any = getUserFromRequest(req);
        if (!userPayload || userPayload.role !== 'NGO') {
            return NextResponse.json({ message: 'Unauthorized. Only NGOs can pick complaints.' }, { status: 401 });
        }

        await connectDB();
        const ngoUser = await User.findById(userPayload.id).select('isVerified');
        if (!ngoUser || !ngoUser.isVerified) {
            return NextResponse.json({ message: 'NGO must be verified by admin before accepting complaints.' }, { status: 403 });
        }

        const { id } = await params;
        const complaintId = id;

        const complaint = await Complaint.findById(complaintId);
        if (!complaint) {
            return NextResponse.json({ message: 'Complaint not found.' }, { status: 404 });
        }

        if (complaint.status !== 'PENDING') {
            return NextResponse.json({ message: 'Complaint is already picked or resolved.' }, { status: 400 });
        }

        complaint.assignedNGOId = userPayload.id;
        complaint.status = 'ACCEPTED';
        await complaint.save();

        // Notify User
        await Notification.create({
            userId: complaint.citizenId,
            message: `Your issue "${complaint.title}" has been picked up by an NGO and is currently being worked on!`,
            type: 'INFO',
            relatedEntityId: complaint._id,
            relatedEntityType: 'Complaint'
        });

        return NextResponse.json({ message: 'Complaint picked successfully', complaint }, { status: 200 });

    } catch (error: any) {
        console.error('Complaint Pick Error:', error);
        return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
    }
}
