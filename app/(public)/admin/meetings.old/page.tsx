
import { redirect } from 'next/navigation';
import Link from 'next/link';

import { auth } from '@/auth';

export default async function AdminMeetingsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  if (session.user.role !== 'admin') {
    redirect('/meetings');
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Meeting Management
          </h1>

          <p className="mt-2 text-gray-600">
            Manage Sacrament Meeting schedules and details.
          </p>
        </div>

        <Link
          href="/admin/meetings/create"
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          + Create Meeting
        </Link>
      </div>

      <div className="rounded-xl border bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800">
          Meetings
        </h2>

        <p className="mt-2 text-gray-600">
          Your scheduled meetings will appear here.
        </p>
      </div>

      <div>
        <Link
          href="/meetings"
          className="text-sm text-blue-600 hover:underline"
        >
          ← Back to Public Meetings
        </Link>
      </div>

    </div>
  );
}
