
import Link from 'next/link';

export default function MeetingNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="max-w-md text-center">

        <h1 className="mb-4 text-3xl font-bold">
          Meeting Not Found
        </h1>

        <p className="mb-6 text-gray-600">
          Sorry, the meeting you&apos;re looking for
          doesn&apos;t exist or may have been deleted.
        </p>

        <Link
          href="/meetings"
          className="inline-block rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          Back to Meetings
        </Link>

      </div>
    </main>
  );
}
