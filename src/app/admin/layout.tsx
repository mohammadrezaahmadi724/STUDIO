import AdminLayout from '@/components/admin/admin-layout';
import { getCurrentUser } from '@/lib/auth';
import { UserRole } from '@/lib/types';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';

export default async function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();

  if (!user || user.role === UserRole.USER) {
    redirect('/dashboard');
  }

  return <AdminLayout>{children}</AdminLayout>;
}
