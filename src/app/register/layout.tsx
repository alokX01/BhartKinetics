import { ReactNode } from 'react';
import { redirectIfAuthenticated } from '@/lib/server-auth';

export default async function RegisterLayout({ children }: { children: ReactNode }) {
  await redirectIfAuthenticated();
  return <>{children}</>;
}
