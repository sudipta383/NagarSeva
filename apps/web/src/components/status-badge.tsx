import { STATUS_LABELS, STATUS_COLORS } from '@nagarseva/shared';

export function StatusBadge({ status }: { status: string }) {
    const color = STATUS_COLORS[status] || '#6b7280';
    const label = STATUS_LABELS[status] || status;

    return (
        <span
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
            style={{
                backgroundColor: `${color}15`,
                color: color,
                border: `1px solid ${color}30`,
            }}
        >
            {label}
        </span>
    );
}
