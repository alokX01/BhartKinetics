import { redirect } from 'next/navigation';
import { getCurrentUserFromCookie, getDashboardPathForRole } from '@/lib/server-auth';

export default async function DashboardIndexPage() {
  const user = await getCurrentUserFromCookie();
  if (!user) {
    redirect('/login');
  }

  redirect(getDashboardPathForRole(user.role));
}
