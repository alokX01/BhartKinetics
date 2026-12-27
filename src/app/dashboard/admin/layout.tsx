import { ReactNode } from 'react';
import { requireUserRole } from '@/lib/server-auth';

export default async function AdminDashboardLayout({ children }: { children: ReactNode }) {
  await requireUserRole('ADMIN');
  return <>{children}</>;
}
