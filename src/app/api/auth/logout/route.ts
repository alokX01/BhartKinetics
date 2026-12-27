import { NextResponse } from 'next/server';

export async function POST() {
    const response = NextResponse.json(
        { message: 'Logout successful' },
        { status: 200 }
    );

    response.cookies.set({
        name: 'token',
        value: '',
        httpOnly: true,
        path: '/',
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        expires: new Date(0) // Expire immediately
    });
    response.headers.set('Cache-Control', 'no-store');

    return response;
}
