'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { ComplaintCard } from '@/components/complaint-card';
import Link from 'next/link';

export default function ComplaintsPage() {
    const { data, isLoading } = useQuery({
        queryKey: ['complaints'],
        queryFn: () => api('/complaints'),
    });

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Complaints</h1>
                <Link
                    href="/complaints/new"
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                >
                    + New Complaint
                </Link>
            </div>

            {isLoading ? (
                <div className="flex items-center justify-center h-64">
                    <p className="text-gray-400">Loading complaints...</p>
                </div>
            ) : data?.data?.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {data.data.map((complaint: any) => (
                        <ComplaintCard
                            key={complaint.id}
                            id={complaint.id}
                            title={complaint.title}
                            category={complaint.category}
                            status={complaint.status}
                            priority={complaint.priority}
                            address={complaint.address}
                            authorName={complaint.authorName || complaint.author?.name || 'Unknown'}
                            createdAt={complaint.createdAt}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
                    <p className="text-4xl mb-4">📭</p>
                    <p className="text-gray-500 mb-4">No complaints found</p>
                    <Link
                        href="/complaints/new"
                        className="text-blue-600 font-medium hover:underline text-sm"
                    >
                        Report the first issue
                    </Link>
                </div>
            )}

            {data?.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                    <span className="text-sm text-gray-500">
                        Page {data.page} of {data.totalPages} ({data.total} total)
                    </span>
                </div>
            )}
        </div>
    );
}
