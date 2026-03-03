interface StatCardProps {
    label: string;
    value: number | string;
    icon: string;
    color: string;
}

export function StatCard({ label, value, icon, color }: StatCardProps) {
    return (
        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{icon}</span>
                <span
                    className="text-xs font-semibold px-2 py-1 rounded-full"
                    style={{ backgroundColor: `${color}15`, color }}
                >
                    {label}
                </span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
    );
}
