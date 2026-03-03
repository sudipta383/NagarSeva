'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { StatCard } from '@/components/stat-card';
import type { DashboardStats } from '@nagarseva/shared';

export default function DashboardPage() {
    const { data: stats, isLoading } = useQuery<DashboardStats>({
        queryKey: ['stats'],
        queryFn: () => api('/complaints/stats'),
    });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <p className="text-gray-400">Loading dashboard...</p>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard
                    label="Total"
                    value={stats?.totalComplaints || 0}
                    icon="📊"
                    color="#3b82f6"
                />
                <StatCard
                    label="Open"
                    value={stats?.openComplaints || 0}
                    icon="🔵"
                    color="#3b82f6"
                />
                <StatCard
                    label="In Progress"
                    value={stats?.inProgressComplaints || 0}
                    icon="🟡"
                    color="#f59e0b"
                />
                <StatCard
                    label="Resolved"
                    value={stats?.resolvedComplaints || 0}
                    icon="✅"
                    color="#10b981"
                />
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Category Breakdown</h2>
                {stats?.categoryBreakdown && Object.keys(stats.categoryBreakdown).length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                        {Object.entries(stats.categoryBreakdown).map(([category, count]) => (
                            <div key={category} className="bg-gray-50 rounded-lg p-3 text-center">
                                <p className="text-2xl font-bold text-gray-900">{count}</p>
                                <p className="text-xs text-gray-500 mt-1">{category.replace(/_/g, ' ')}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-400">No complaints yet. Be the first to report an issue!</p>
                )}
            </div>
        </div>
    );
}
