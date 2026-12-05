
import { signOut } from '@/auth';

export default function SignOutButton() {
  return (
    <form
      action={async () => {
        'use server';
        await signOut({
          redirectTo: '/login',
        });
      }}
    >
      <button
        type="submit"
        className="w-full rounded-lg bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-700"
      >
        Sign Out
      </button>
    </form>
  );
}
