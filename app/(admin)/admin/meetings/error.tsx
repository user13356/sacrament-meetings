
'use client';

export default function MeetingsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="max-w-md text-center">

        <h1 className="mb-4 text-2xl font-bold">
          Something went wrong!
        </h1>

        <p className="mb-6 text-gray-600">
          We couldn&apos;t load your meetings. Please try again.
        </p>

        <button
          onClick={() => reset()}
          className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          Try Again
        </button>

      </div>
    </main>
  );
}
