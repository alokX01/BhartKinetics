import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Notification from '@/models/Notification';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
    try {
        const userPayload: any = getUserFromRequest(req);
        if (!userPayload) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const notifications = await Notification.find({ userId: userPayload.id })
            .sort({ createdAt: -1 })
            .limit(30);

        return NextResponse.json({ notifications }, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
    }
}

export async function PATCH(req: NextRequest) {
    try {
        const userPayload: any = getUserFromRequest(req);
        if (!userPayload) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const body = await req.json();
        const { notificationId } = body;

        if (notificationId) {
            await Notification.findOneAndUpdate(
                { _id: notificationId, userId: userPayload.id },
                { isRead: true }
            );
        } else {
            // Mark all as read
            await Notification.updateMany(
                { userId: userPayload.id, isRead: false },
                { isRead: true }
            );
        }

        return NextResponse.json({ message: 'Notifications marked as read' }, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
    }
}
