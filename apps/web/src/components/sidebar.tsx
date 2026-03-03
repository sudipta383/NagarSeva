'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const links = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/complaints', label: 'All Complaints', icon: '📋' },
    { href: '/complaints/new', label: 'New Complaint', icon: '➕' },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-60 bg-white border-r border-gray-200 min-h-[calc(100vh-57px)] p-4">
            <nav className="flex flex-col gap-1">
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={clsx(
                            'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                            pathname === link.href
                                ? 'bg-blue-50 text-blue-700'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                        )}
                    >
                        <span>{link.icon}</span>
                        {link.label}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}
