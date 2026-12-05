
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SignOutButton } from '@/components/sign-out-button';

const links = [
    {
        name: 'Dashboard',
        href: '/admin',
    },
    {
        name: 'Manage Meetings',
        href: '/admin/meetings',
    },
    {
        name: 'Create Meeting',
        href: '/admin/meetings/create',
    },
    {
        name: 'Manage Users',
        href: '/admin/users',
    },
    {
        name: 'Register User',
        href: '/admin/users/new',
    },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside className="flex min-h-full w-64 flex-col border-r bg-white p-5">

            {/* SIDEBAR HEADER */}
            <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900">
                    Meeting Admin
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Administration Panel
                </p>
            </div>

            {/* NAVIGATION */}
            <nav className="flex-1 space-y-2">
                {links.map((link) => {
                    const isActive =
                        pathname === link.href ||
                        (link.href !== '/admin' &&
                            pathname.startsWith(link.href + '/'));

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`block rounded-lg px-4 py-3 text-sm font-medium transition ${isActive
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            {link.name}
                        </Link>
                    );
                })}
            </nav>

            {/* PUBLIC WEBSITE */}
            <div className="border-t pt-5">
                <Link
                    href="/meetings"
                    className="mb-4 block rounded-lg px-4 py-3 text-sm text-gray-600 hover:bg-gray-100"
                >
                    View Public Meetings
                </Link>

                {/* SIGN OUT */}
                <SignOutButton />
            </div>

        </aside>
    );
}
