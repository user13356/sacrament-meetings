
import Link from 'next/link';
import { redirect } from 'next/navigation';

import { auth } from '@/auth';
import { getMeetings } from '@/lib/meetings-db';
import { deleteMeeting } from '@/lib/actions';

export const dynamic = 'force-dynamic';

export default async function AdminMeetingsPage() {
  // Check administrator authentication
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  if (session.user.role !== 'admin') {
    redirect('/meetings');
  }

  // Retrieve meetings
  const meetings = await getMeetings();

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Meeting Management
          </h1>

          <p className="mt-1 text-sm text-gray-600">
            Create, edit and manage Sacrament Meetings.
          </p>
        </div>

        <Link
          href="/admin/meetings/create"
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + Create Meeting
        </Link>
      </div>

      {/* MEETING COUNT */}
      <div className="rounded-lg border bg-white p-5">
        <p className="text-sm text-gray-500">
          Total Meetings
        </p>

        <p className="mt-1 text-3xl font-bold text-gray-900">
          {meetings.length}
        </p>
      </div>

      {/* MEETINGS TABLE */}
      <div className="overflow-hidden rounded-lg border bg-white">

        <div className="border-b px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            All Meetings
          </h2>
        </div>

        {meetings.length === 0 ? (
          <div className="p-10 text-center">

            <p className="text-gray-600">
              No meetings have been created yet.
            </p>

            <Link
              href="/admin/meetings/create"
              className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:underline"
            >
              Create your first meeting
            </Link>

          </div>
        ) : (

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Meeting Type</th>
                  <th className="px-5 py-4">Presiding</th>
                  <th className="px-5 py-4">Conducting</th>
                  <th className="px-5 py-4 text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">

                {meetings.map((meeting) => (

                  <tr
                    key={meeting.id}
                    className="hover:bg-gray-50"
                  >

                    <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-900">
                      {new Date(
                        `${meeting.date}T00:00:00`
                      ).toLocaleDateString('en-ZA')}
                    </td>

                    <td className="px-5 py-4 capitalize">
                      {meeting.meetingType}
                    </td>

                    <td className="px-5 py-4">
                      {meeting.presiding}
                    </td>

                    <td className="px-5 py-4">
                      {meeting.conducting}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-3">

                        {/* EDIT */}
                        <Link
                          href={`/admin/meetings/${meeting.id}/edit`}
                          className="font-medium text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </Link>

                        {/* DELETE */}
                        <form
                          action={async () => {
                            'use server';
                            await deleteMeeting(meeting.id);
                          }}
                        >
                          <button
                            type="submit"
                            className="font-medium text-red-600 hover:text-red-800"
                          >
                            Delete
                          </button>
                        </form>

                      </div>
                    </td>

                  </tr>

                ))}

              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
