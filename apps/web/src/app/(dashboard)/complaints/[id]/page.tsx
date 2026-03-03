'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api';
import { useAuthStore } from '@/lib/auth';
import { StatusBadge } from '@/components/status-badge';
import { CATEGORY_LABELS, PRIORITY_LABELS } from '@nagarseva/shared';
import { useState } from 'react';

export default function ComplaintDetailPage() {
    const { id } = useParams<{ id: string }>();
    const { token } = useAuthStore();
    const [comment, setComment] = useState('');
    const [posting, setPosting] = useState(false);

    const { data: complaint, isLoading, refetch } = useQuery({
        queryKey: ['complaint', id],
        queryFn: () => api(`/complaints/${id}`),
    });

    const handleComment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!comment.trim() || !token) return;

        setPosting(true);
        try {
            await api(`/complaints/${id}/comments`, {
                method: 'POST',
                body: { content: comment },
                token,
            });
            setComment('');
            refetch();
        } catch {
        } finally {
            setPosting(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <p className="text-gray-400">Loading complaint...</p>
            </div>
        );
    }

    if (!complaint) {
        return (
            <div className="text-center py-20">
                <p className="text-gray-500">Complaint not found</p>
            </div>
        );
    }

    const date = new Date(complaint.createdAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    return (
        <div className="max-w-3xl">
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
                <div className="flex items-start justify-between mb-4">
                    <h1 className="text-xl font-bold text-gray-900">{complaint.title}</h1>
                    <StatusBadge status={complaint.status} />
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md">
                        {CATEGORY_LABELS[complaint.category] || complaint.category}
                    </span>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md">
                        {PRIORITY_LABELS[complaint.priority] || complaint.priority}
                    </span>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed mb-4">{complaint.description}</p>

                <div className="grid grid-cols-2 gap-4 text-sm border-t border-gray-100 pt-4">
                    <div>
                        <p className="text-gray-400 text-xs mb-1">Location</p>
                        <p className="text-gray-700">📍 {complaint.address}</p>
                    </div>
                    <div>
                        <p className="text-gray-400 text-xs mb-1">Reported by</p>
                        <p className="text-gray-700">{complaint.author?.name}</p>
                    </div>
                    <div>
                        <p className="text-gray-400 text-xs mb-1">Filed on</p>
                        <p className="text-gray-700">{date}</p>
                    </div>
                    {complaint.assignee && (
                        <div>
                            <p className="text-gray-400 text-xs mb-1">Assigned to</p>
                            <p className="text-gray-700">{complaint.assignee.name}</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Comments ({complaint.comments?.length || 0})
                </h2>

                {complaint.comments?.length > 0 ? (
                    <div className="flex flex-col gap-4 mb-6">
                        {complaint.comments.map((c: any) => (
                            <div key={c.id} className="bg-gray-50 rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-gray-900">{c.author?.name}</span>
                                    <span className="text-xs text-gray-400">
                                        {new Date(c.createdAt).toLocaleDateString('en-IN')}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-600">{c.content}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-400 mb-6">No comments yet</p>
                )}

                {token && (
                    <form onSubmit={handleComment} className="flex gap-3">
                        <input
                            type="text"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Add a comment..."
                            className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <button
                            type="submit"
                            disabled={posting || !comment.trim()}
                            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 transition-colors"
                        >
                            Post
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
