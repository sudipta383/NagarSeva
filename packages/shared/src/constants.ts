export const STATUS_LABELS: Record<string, string> = {
    OPEN: 'Open',
    IN_PROGRESS: 'In Progress',
    RESOLVED: 'Resolved',
    CLOSED: 'Closed',
    REJECTED: 'Rejected',
};

export const CATEGORY_LABELS: Record<string, string> = {
    POTHOLE: 'Pothole',
    WATER_SUPPLY: 'Water Supply',
    ELECTRICITY: 'Electricity',
    GARBAGE: 'Garbage Collection',
    DRAINAGE: 'Drainage',
    STREET_LIGHT: 'Street Light',
    ROAD_DAMAGE: 'Road Damage',
    ENCROACHMENT: 'Encroachment',
    NOISE: 'Noise Pollution',
    OTHER: 'Other',
};

export const PRIORITY_LABELS: Record<string, string> = {
    LOW: 'Low',
    MEDIUM: 'Medium',
    HIGH: 'High',
    URGENT: 'Urgent',
};

export const ROLE_LABELS: Record<string, string> = {
    CITIZEN: 'Citizen',
    OFFICIAL: 'Official',
    ADMIN: 'Administrator',
};

export const STATUS_COLORS: Record<string, string> = {
    OPEN: '#3b82f6',
    IN_PROGRESS: '#f59e0b',
    RESOLVED: '#10b981',
    CLOSED: '#6b7280',
    REJECTED: '#ef4444',
};

export const PRIORITY_COLORS: Record<string, string> = {
    LOW: '#6b7280',
    MEDIUM: '#3b82f6',
    HIGH: '#f59e0b',
    URGENT: '#ef4444',
};
