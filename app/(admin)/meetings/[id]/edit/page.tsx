
import { auth } from '@/auth';
import { getMeetingById } from '@/lib/meetings-db';
import EditMeetingForm from '@/components/edit-meeting-form';
import { redirect, notFound } from 'next/navigation';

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
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-lg">

        <h1 className="mb-2 text-3xl font-bold text-blue-950">
          Edit Sacrament Meeting
        </h1>

        <p className="mb-8 text-gray-600">
          Update the meeting details below.
        </p>

        <EditMeetingForm meeting={meeting} />

      </div>
    </main>
  );
}
