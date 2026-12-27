import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Movement from '@/models/Movement';
import User from '@/models/User';
import Notification from '@/models/Notification';
import { getUserFromRequest } from '@/lib/auth';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userPayload: any = getUserFromRequest(req);
        if (!userPayload || userPayload.role !== 'CITIZEN') {
            return NextResponse.json({ message: 'Unauthorized. Only citizens can join movements.' }, { status: 401 });
        }

        await connectDB();
        const { id } = await params;
        const movementId = id;

        const movement = await Movement.findById(movementId);
        if (!movement) {
            return NextResponse.json({ message: 'Movement not found.' }, { status: 404 });
        }

        if (movement.participants.includes(userPayload.id)) {
            return NextResponse.json({ message: 'You have already joined this movement.' }, { status: 400 });
        }

        movement.participants.push(userPayload.id);
        await movement.save();

        // Give citizen 20 points
        await User.findByIdAndUpdate(userPayload.id, { 
            $inc: { points: 20 },
            $push: { movementsJoined: movement._id }
        });

        // Notify the NGO
        await Notification.create({
            userId: movement.ngoId,
            message: `A new volunteer has joined your movement "${movement.title}"!`,
            type: 'INFO',
            relatedEntityId: movement._id,
            relatedEntityType: 'Movement'
        });

        return NextResponse.json({ message: 'Successfully joined movement', movement }, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
    }
}
