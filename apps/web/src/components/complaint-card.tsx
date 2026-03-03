import Link from 'next/link';
import { StatusBadge } from './status-badge';
import { CATEGORY_LABELS, PRIORITY_LABELS } from '@nagarseva/shared';

interface ComplaintCardProps {
    id: string;
    title: string;
    category: string;
    status: string;
    priority: string;
    address: string;
    authorName: string;
    createdAt: string;
}

export function ComplaintCard({
    id,
    title,
    category,
    status,
    priority,
    address,
    authorName,
    createdAt,
}: ComplaintCardProps) {
    const date = new Date(createdAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });

    return (
        <Link href={`/complaints/${id}`}>
            <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                    <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">{title}</h3>
                    <StatusBadge status={status} />
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
                        {CATEGORY_LABELS[category] || category}
                    </span>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
                        {PRIORITY_LABELS[priority] || priority}
                    </span>
                </div>

                <p className="text-xs text-gray-500 mb-2 line-clamp-1">📍 {address}</p>

                <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>by {authorName}</span>
                    <span>{date}</span>
                </div>
            </div>
        </Link>
    );
}
