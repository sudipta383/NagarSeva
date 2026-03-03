import { Controller, Get, Post, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { WardsService } from './wards.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@ApiTags('wards')
@Controller('wards')
export class WardsController {
    constructor(private wardsService: WardsService) { }

    @Get()
    async findAll() {
        return this.wardsService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.wardsService.findOne(id);
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @Post()
    async create(@Body() data: { name: string; number: number; zone: string }) {
        return this.wardsService.create(data);
    }
}
