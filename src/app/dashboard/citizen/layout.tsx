import { ReactNode } from 'react';
import { requireUserRole } from '@/lib/server-auth';

export default async function CitizenDashboardLayout({ children }: { children: ReactNode }) {
  await requireUserRole('CITIZEN');
  return <>{children}</>;
}
