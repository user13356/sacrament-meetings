
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import type { ReactNode } from 'react';

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  if (session.user.role !== 'admin') {
    redirect('/meetings');
  }

  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
}
