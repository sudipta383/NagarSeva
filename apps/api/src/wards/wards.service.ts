import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WardsService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.ward.findMany({
            orderBy: { number: 'asc' },
            include: {
                _count: { select: { complaints: true, officials: true } },
            },
        });
    }

    async findOne(id: string) {
        return this.prisma.ward.findUnique({
            where: { id },
            include: {
                officials: { select: { id: true, name: true, email: true } },
                _count: { select: { complaints: true } },
            },
        });
    }

    async create(data: { name: string; number: number; zone: string }) {
        return this.prisma.ward.create({ data });
    }
}
