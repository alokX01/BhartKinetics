import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Complaint from '@/models/Complaint';
import Notification from '@/models/Notification';
import User from '@/models/User';
import { getUserFromRequest } from '@/lib/auth';

const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userPayload: any = getUserFromRequest(req);
        if (!userPayload || userPayload.role !== 'NGO') {
            return NextResponse.json({ message: 'Unauthorized. Only NGOs can resolve complaints.' }, { status: 401 });
        }

        await connectDB();
        const ngoUser = await User.findById(userPayload.id).select('isVerified');
        if (!ngoUser || !ngoUser.isVerified) {
            return NextResponse.json({ message: 'NGO must be verified by admin before resolving complaints.' }, { status: 403 });
        }

        const { id } = await params;
        const complaintId = id;

        const complaint = await Complaint.findById(complaintId);
        if (!complaint) {
            return NextResponse.json({ message: 'Complaint not found.' }, { status: 404 });
        }

        if (complaint.status !== 'ACCEPTED' || !complaint.assignedNGOId || complaint.assignedNGOId.toString() !== userPayload.id) {
            return NextResponse.json({ message: 'You can only resolve issues you have picked.' }, { status: 400 });
        }

        const formData = await req.formData();
        const afterImage = formData.get('afterImage') as File;

        if (!afterImage) {
            return NextResponse.json({ message: 'An after image is required to mark as resolved.' }, { status: 400 });
        }

        if (!afterImage.type.startsWith('image/')) {
            return NextResponse.json({ message: 'Only image files are allowed' }, { status: 400 });
        }

        if (afterImage.size > MAX_IMAGE_SIZE_BYTES) {
            return NextResponse.json({ message: 'Image size must be 10MB or less' }, { status: 400 });
        }

        // Upload image to Cloudinary
        const bytes = await afterImage.arrayBuffer();
        const buffer = Buffer.from(bytes);
        
        let imageUrl = '';
        try {
            const { uploadImageToCloudinary } = await import('@/lib/cloudinary');
            imageUrl = await uploadImageToCloudinary(buffer, 'civicConnect/complaints');
        } catch (uploadError: unknown) {
            console.error('Failed to upload to Cloudinary:', uploadError);
            const detail = uploadError instanceof Error ? uploadError.message : 'Unknown Cloudinary error';
            return NextResponse.json(
                {
                    message: 'Image upload failed',
                    ...(process.env.NODE_ENV !== 'production' ? { detail } : {}),
                },
                { status: 500 }
            );
        }

        complaint.status = 'RESOLVED';
        complaint.images.after = imageUrl;
        await complaint.save();

        // Notify User
        await Notification.create({
            userId: complaint.citizenId,
            message: `Your issue "${complaint.title}" has been RESOLVED! Thank you for reporting.`,
            type: 'SUCCESS',
            relatedEntityId: complaint._id,
            relatedEntityType: 'Complaint'
        });

        return NextResponse.json({ message: 'Complaint resolved successfully', complaint }, { status: 200 });

    } catch (error: any) {
        console.error('Complaint Resolve Error:', error);
        return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
    }
}
