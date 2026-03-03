export type UserRole = 'CITIZEN' | 'OFFICIAL' | 'ADMIN';

export type ComplaintStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED' | 'REJECTED';

export type ComplaintCategory =
    | 'POTHOLE'
    | 'WATER_SUPPLY'
    | 'ELECTRICITY'
    | 'GARBAGE'
    | 'DRAINAGE'
    | 'STREET_LIGHT'
    | 'ROAD_DAMAGE'
    | 'ENCROACHMENT'
    | 'NOISE'
    | 'OTHER';

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface UserProfile {
    id: string;
    email: string;
    name: string;
    phone: string | null;
    role: UserRole;
    wardId: string | null;
    createdAt: string;
}

export interface ComplaintSummary {
    id: string;
    title: string;
    category: ComplaintCategory;
    status: ComplaintStatus;
    priority: Priority;
    address: string;
    authorId: string;
    authorName: string;
    wardId: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface ComplaintDetail extends ComplaintSummary {
    description: string;
    latitude: number | null;
    longitude: number | null;
    assigneeId: string | null;
    assigneeName: string | null;
    resolvedAt: string | null;
    attachments: AttachmentInfo[];
    comments: CommentInfo[];
}

export interface AttachmentInfo {
    id: string;
    url: string;
    filename: string;
    mimetype: string;
    size: number;
}

export interface CommentInfo {
    id: string;
    content: string;
    authorId: string;
    authorName: string;
    createdAt: string;
}

export interface WardInfo {
    id: string;
    name: string;
    number: number;
    zone: string;
}

export interface NotificationInfo {
    id: string;
    title: string;
    message: string;
    read: boolean;
    link: string | null;
    createdAt: string;
}

export interface DashboardStats {
    totalComplaints: number;
    openComplaints: number;
    inProgressComplaints: number;
    resolvedComplaints: number;
    avgResolutionDays: number;
    categoryBreakdown: Record<ComplaintCategory, number>;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface AuthTokens {
    accessToken: string;
    user: UserProfile;
}
