
import Link from 'next/link';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import CreateMeetingForm from '@/components/create-meeting-form';

export default async function CreateMeetingPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  if (session.user.role !== 'admin') {
    redirect('/meetings');
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div>
        <Link
          href="/admin/meetings"
          className="text-sm text-blue-600 hover:underline"
        >
          ← Back to Meetings
        </Link>

        <h1 className="mt-4 text-2xl font-bold">
          Create New Meeting
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          Enter the details for the new Sacrament Meeting.
        </p>
      </div>

      <CreateMeetingForm />
    </div>
  );
}
