import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyToken } from '@/lib/auth';

export type UserRole = 'CITIZEN' | 'NGO' | 'ADMIN';

export interface AuthTokenPayload {
  id: string;
  role: UserRole;
}

const DASHBOARD_BY_ROLE: Record<UserRole, string> = {
  CITIZEN: '/dashboard/citizen',
  NGO: '/dashboard/ngo',
  ADMIN: '/dashboard/admin',
};

function normalizeRole(role: unknown): UserRole | null {
  const normalized = String(role || '').toUpperCase();
  if (normalized === 'CITIZEN' || normalized === 'NGO' || normalized === 'ADMIN') {
    return normalized;
  }
  return null;
}

export function getDashboardPathForRole(role: unknown): string {
  const normalized = normalizeRole(role);
  return normalized ? DASHBOARD_BY_ROLE[normalized] : '/login';
}

export async function getCurrentUserFromCookie(): Promise<AuthTokenPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) return null;

  const decoded = verifyToken(token) as Record<string, unknown> | null;
  if (!decoded) return null;

  const role = normalizeRole(decoded.role);
  const id = decoded.id ? String(decoded.id) : '';
  if (!role || !id) return null;

  return { id, role };
}

export async function requireUserRole(role: UserRole): Promise<AuthTokenPayload> {
  const user = await getCurrentUserFromCookie();
  if (!user) redirect('/login');
  if (user.role !== role) redirect(getDashboardPathForRole(user.role));
  return user;
}

export async function redirectIfAuthenticated(): Promise<void> {
  const user = await getCurrentUserFromCookie();
  if (user) redirect(getDashboardPathForRole(user.role));
}
