import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET && process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET must be set in production');
}

export type AuthRole = 'CITIZEN' | 'NGO' | 'ADMIN';

export interface AuthTokenPayload {
    id: string;
    role: AuthRole;
}

const getJwtSecret = () => JWT_SECRET || 'local_dev_jwt_secret_change_me';

export const signToken = (payload: AuthTokenPayload) => {
    return jwt.sign(payload, getJwtSecret(), { expiresIn: '7d' });
};

export const verifyToken = (token: string) => {
    try {
        return jwt.verify(token, getJwtSecret()) as AuthTokenPayload;
    } catch (error) {
        return null;
    }
};

export const getUserFromRequest = (req: NextRequest) => {
    const token = req.cookies.get('token')?.value;
    if (!token) return null;

    return verifyToken(token);
};
