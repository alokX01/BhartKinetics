import { ReactNode } from 'react';
import { requireUserRole } from '@/lib/server-auth';

export default async function NGODashboardLayout({ children }: { children: ReactNode }) {
  await requireUserRole('NGO');
  return <>{children}</>;
}
