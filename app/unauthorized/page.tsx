
import Link from 'next/link';

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">
        Access Denied
      </h1>

      <p>
        You do not have permission to access this page.
      </p>

      <Link
        href="/"
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        Return Home
      </Link>
    </main>
  );
}
