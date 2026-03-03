'use client';

import Link from 'next/link';
import { useAuthStore } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export function Navbar() {
    const { user, logout } = useAuthStore();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    return (
        <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-50">
            <Link href="/" className="text-xl font-bold text-blue-600 tracking-tight">
                NagarSeva
            </Link>

            <div className="flex items-center gap-4">
                {user ? (
                    <>
                        <Link
                            href="/dashboard"
                            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            Dashboard
                        </Link>
                        <Link
                            href="/complaints"
                            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            Complaints
                        </Link>
                        <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200">
                            <span className="text-sm text-gray-700">{user.name}</span>
                            <button
                                onClick={handleLogout}
                                className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="flex items-center gap-3">
                        <Link
                            href="/login"
                            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            Login
                        </Link>
                        <Link
                            href="/register"
                            className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium transition-colors"
                        >
                            Register
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
