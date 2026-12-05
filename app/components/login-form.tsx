
import Link from 'next/link';
import { auth, signOut } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AdminSidebar() {
    const session = await auth();

    if (!session?.user) {
        redirect('/login');
    }

    if (session.user.role !== 'admin') {
        redirect('/meetings');
    }

    return (
        <aside className="flex min-h-screen w-64 flex-col border-r bg-gray-900 p-5 text-white">

            <div className="mb-8">
                <h2 className="text-xl font-bold">
                    Admin Panel
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                    Sacrament Meetings
                </p>
            </div>

            <nav className="flex flex-1 flex-col gap-2">

                <Link
                    href="/admin/meetings"
                    className="rounded-lg px-4 py-3 hover:bg-gray-700"
                >
                    Meeting Management
                </Link>

                <Link
                    href="/admin/meetings/create"
                    className="rounded-lg px-4 py-3 hover:bg-gray-700"
                >
                    + Create Meeting
                </Link>

                <Link
                    href="/meetings"
                    className="rounded-lg px-4 py-3 hover:bg-gray-700"
                >
                    View Public Meetings
                </Link>

            </nav>

            <div className="border-t border-gray-700 pt-5">

                <p className="mb-3 text-sm text-gray-400">
                    Signed in as:
                </p>

                <p className="mb-4 font-medium">
                    {session.user.name || session.user.email}
                </p>

                <form
                    action={async () => {
                        'use server';
                        await signOut({ redirectTo: '/login' });
                    }}
                >
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-red-600 px-4 py-3 font-medium hover:bg-red-700"
                    >
                        Sign Out
                    </button>
                </form>

            </div>

        </aside>
    );
}
