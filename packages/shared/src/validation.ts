import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export const registerSchema = z.object({
    name: z.string().min(2).max(100),
    email: z.string().email(),
    password: z.string().min(6),
    phone: z.string().optional(),
});

export const createComplaintSchema = z.object({
    title: z.string().min(5).max(200),
    description: z.string().min(10).max(2000),
    category: z.enum([
        'POTHOLE',
        'WATER_SUPPLY',
        'ELECTRICITY',
        'GARBAGE',
        'DRAINAGE',
        'STREET_LIGHT',
        'ROAD_DAMAGE',
        'ENCROACHMENT',
        'NOISE',
        'OTHER',
    ]),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
    address: z.string().min(5).max(500),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    wardId: z.string().optional(),
});

export const updateComplaintSchema = z.object({
    status: z.enum(['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'REJECTED']).optional(),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
    assigneeId: z.string().optional(),
});

export const addCommentSchema = z.object({
    content: z.string().min(1).max(1000),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type CreateComplaintInput = z.infer<typeof createComplaintSchema>;
export type UpdateComplaintInput = z.infer<typeof updateComplaintSchema>;
export type AddCommentInput = z.infer<typeof addCommentSchema>;
