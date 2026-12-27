import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Complaint from '@/models/Complaint';
import { getUserFromRequest } from '@/lib/auth';

const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB

export async function POST(req: NextRequest) {
    try {
        const userPayload: any = getUserFromRequest(req);
        if (!userPayload || userPayload.role !== 'CITIZEN') {
            return NextResponse.json({ message: 'Unauthorized. Only citizens can post complaints.' }, { status: 401 });
        }

        await connectDB();

        const formData = await req.formData();
        const category = formData.get('category') as string;
        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const lat = formData.get('lat');
        const lng = formData.get('lng');
        const address = formData.get('address') as string;
        const beforeImage = formData.get('beforeImage') as File;

        if (!title || !category || !description || !lat || !lng || !address || !beforeImage) {
            return NextResponse.json({ message: 'All fields are required' }, { status: 400 });
        }

        if (!beforeImage.type.startsWith('image/')) {
            return NextResponse.json({ message: 'Only image files are allowed' }, { status: 400 });
        }

        if (beforeImage.size > MAX_IMAGE_SIZE_BYTES) {
            return NextResponse.json({ message: 'Image size must be 10MB or less' }, { status: 400 });
        }

        const parsedLat = parseFloat(lat as string);
        const parsedLng = parseFloat(lng as string);
        if (Number.isNaN(parsedLat) || Number.isNaN(parsedLng)) {
            return NextResponse.json({ message: 'Invalid location coordinates' }, { status: 400 });
        }

        // Upload image to Cloudinary
        const bytes = await beforeImage.arrayBuffer();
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

        // Create complaint
        const complaint = await Complaint.create({
            citizenId: userPayload.id,
            category,
            title,
            description,
            location: {
                lat: parsedLat,
                lng: parsedLng,
                address,
            },
            images: {
                before: imageUrl
            },
            status: 'PENDING'
        });

        // Award points to CITIZEN for posting a problem
        await import('@/models/User').then(async ({ default: User }) => {
            await User.findByIdAndUpdate(userPayload.id, { $inc: { points: 10 } });
        });

        return NextResponse.json({ message: 'Complaint created successfully', complaint }, { status: 201 });

    } catch (error: any) {
        console.error('Complaint Upload Error:', error);
        return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
    }
}

export async function GET(req: NextRequest) {
    try {
        const userPayload: any = getUserFromRequest(req);
        // If not authenticated, we could return public complaints for "Impact View", 
        // but the MVP requirement implies we might want to see resolved ones.
        // Let's allow public access to 'RESOLVED' complaints.

        await connectDB();

        const { searchParams } = new URL(req.url);
        const statusFilter = searchParams.get('status');
        const isPublic = searchParams.get('public') === 'true';

        let filter: any = {};

        if (isPublic) {
            // Public impact view sees only resolved complaints usually, or all to show progress
            filter.status = 'RESOLVED';
        } else if (userPayload) {
            if (userPayload.role === 'CITIZEN') {
                filter.citizenId = userPayload.id;
            } else if (userPayload.role === 'NGO') {
                // Find complaints in their service area, or simply unassigned/assigned to them
                // For MVP, NGOs see all pending complaints, plus ones assigned to them
                filter.$or = [
                    { status: 'PENDING' },
                    { assignedNGOId: userPayload.id } // their accepted ones
                ];
            }
        } else {
            filter.status = 'RESOLVED'; // Default for unauthenticated
        }

        if (statusFilter && !isPublic) {
            filter.status = statusFilter;
        }

        const complaints = await Complaint.find(filter)
            .sort({ createdAt: -1 })
            .populate('citizenId', 'name')
            .populate('assignedNGOId', 'name');

        return NextResponse.json({ complaints }, { status: 200 });

    } catch (error: any) {
        console.error('Fetch Complaints Error:', error);
        return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
    }
}
