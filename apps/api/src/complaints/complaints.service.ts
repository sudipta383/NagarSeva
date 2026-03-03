import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateComplaintDto } from './dto/create-complaint.dto';
import { UpdateComplaintDto } from './dto/update-complaint.dto';

@Injectable()
export class ComplaintsService {
    constructor(private prisma: PrismaService) { }

    async create(authorId: string, dto: CreateComplaintDto) {
        return this.prisma.complaint.create({
            data: {
                ...dto,
                authorId,
                category: dto.category as any,
                priority: (dto.priority as any) || 'MEDIUM',
            },
            include: {
                author: { select: { id: true, name: true } },
                ward: true,
            },
        });
    }

    async findAll(params: {
        page?: number;
        limit?: number;
        status?: string;
        category?: string;
        wardId?: string;
        authorId?: string;
    }) {
        const { page = 1, limit = 20, status, category, wardId, authorId } = params;
        const skip = (page - 1) * limit;

        const where: any = {};
        if (status) where.status = status;
        if (category) where.category = category;
        if (wardId) where.wardId = wardId;
        if (authorId) where.authorId = authorId;

        const [data, total] = await Promise.all([
            this.prisma.complaint.findMany({
                where,
                skip,
                take: limit,
                include: {
                    author: { select: { id: true, name: true } },
                    ward: { select: { id: true, name: true, number: true } },
                    _count: { select: { comments: true, attachments: true } },
                },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.complaint.count({ where }),
        ]);

        return {
            data: data.map((c) => ({
                ...c,
                authorName: c.author.name,
                commentsCount: c._count.comments,
                attachmentsCount: c._count.attachments,
            })),
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }

    async findOne(id: string) {
        const complaint = await this.prisma.complaint.findUnique({
            where: { id },
            include: {
                author: { select: { id: true, name: true, email: true } },
                assignee: { select: { id: true, name: true } },
                ward: true,
                attachments: true,
                comments: {
                    include: { author: { select: { id: true, name: true } } },
                    orderBy: { createdAt: 'asc' },
                },
            },
        });

        if (!complaint) throw new NotFoundException('Complaint not found');
        return complaint;
    }

    async update(id: string, dto: UpdateComplaintDto) {
        const complaint = await this.prisma.complaint.findUnique({ where: { id } });
        if (!complaint) throw new NotFoundException('Complaint not found');

        const data: any = { ...dto };
        if (dto.status) data.status = dto.status;
        if (dto.status === 'RESOLVED') data.resolvedAt = new Date();

        return this.prisma.complaint.update({
            where: { id },
            data,
            include: {
                author: { select: { id: true, name: true } },
                assignee: { select: { id: true, name: true } },
            },
        });
    }

    async addComment(complaintId: string, authorId: string, content: string) {
        const complaint = await this.prisma.complaint.findUnique({ where: { id: complaintId } });
        if (!complaint) throw new NotFoundException('Complaint not found');

        return this.prisma.comment.create({
            data: { content, authorId, complaintId },
            include: { author: { select: { id: true, name: true } } },
        });
    }

    async getStats(wardId?: string) {
        const where: any = wardId ? { wardId } : {};

        const [total, open, inProgress, resolved, categoryBreakdown] = await Promise.all([
            this.prisma.complaint.count({ where }),
            this.prisma.complaint.count({ where: { ...where, status: 'OPEN' } }),
            this.prisma.complaint.count({ where: { ...where, status: 'IN_PROGRESS' } }),
            this.prisma.complaint.count({ where: { ...where, status: 'RESOLVED' } }),
            this.prisma.complaint.groupBy({
                by: ['category'],
                where,
                _count: { category: true },
            }),
        ]);

        const breakdown: Record<string, number> = {};
        categoryBreakdown.forEach((item) => {
            breakdown[item.category] = item._count.category;
        });

        return {
            totalComplaints: total,
            openComplaints: open,
            inProgressComplaints: inProgress,
            resolvedComplaints: resolved,
            avgResolutionDays: 0,
            categoryBreakdown: breakdown,
        };
    }
}
