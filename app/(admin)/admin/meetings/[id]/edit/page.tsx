
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';

import { auth } from '@/auth';
import { getMeetingById } from '@/lib/meetings-db';
import EditMeetingForm from '@/components/edit-meeting-form';

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditMeetingPage({ params }: Props) {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  if (session.user.role !== 'admin') {
    redirect('/meetings');
  }

  const { id } = await params;
  const meetingId = Number(id);

  if (!Number.isSafeInteger(meetingId) || meetingId <= 0) {
    notFound();
  }

  const meeting = await getMeetingById(meetingId);

  if (!meeting) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">

      <div>
        <Link
          href="/admin/meetings"
          className="text-sm text-blue-600 hover:underline"
        >
          ← Back to Meetings
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          Edit Meeting
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          Update the details for this Sacrament Meeting.
        </p>
      </div>

      <EditMeetingForm meeting={meeting} />

    </div>
  );
}
