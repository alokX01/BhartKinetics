import { NextResponse } from 'next/server';

export async function PATCH() {
    return NextResponse.json(
        {
            message: 'Deprecated endpoint. Use /api/complaints/[id]/pick and /api/complaints/[id]/resolve.',
        },
        { status: 410 }
    );
}
