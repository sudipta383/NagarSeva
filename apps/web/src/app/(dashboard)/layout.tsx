import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Navbar />
            <div className="flex">
                <Sidebar />
                <main className="flex-1 p-6 min-h-[calc(100vh-57px)] bg-gray-50">
                    {children}
                </main>
            </div>
        </>
    );
}
