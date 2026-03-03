import {
    Controller,
    Get,
    Post,
    Patch,
    Param,
    Body,
    Query,
    UseGuards,
    Request,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ComplaintsService } from './complaints.service';
import { CreateComplaintDto } from './dto/create-complaint.dto';
import { UpdateComplaintDto } from './dto/update-complaint.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@ApiTags('complaints')
@Controller('complaints')
export class ComplaintsController {
    constructor(private complaintsService: ComplaintsService) { }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Post()
    async create(@Request() req: any, @Body() dto: CreateComplaintDto) {
        return this.complaintsService.create(req.user.id, dto);
    }

    @Get()
    async findAll(
        @Query('page') page?: string,
        @Query('limit') limit?: string,
        @Query('status') status?: string,
        @Query('category') category?: string,
        @Query('wardId') wardId?: string,
    ) {
        return this.complaintsService.findAll({
            page: page ? parseInt(page) : 1,
            limit: limit ? parseInt(limit) : 20,
            status,
            category,
            wardId,
        });
    }

    @Get('stats')
    async getStats(@Query('wardId') wardId?: string) {
        return this.complaintsService.getStats(wardId);
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.complaintsService.findOne(id);
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN', 'OFFICIAL')
    @Patch(':id')
    async update(@Param('id') id: string, @Body() dto: UpdateComplaintDto) {
        return this.complaintsService.update(id, dto);
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Post(':id/comments')
    async addComment(
        @Param('id') id: string,
        @Request() req: any,
        @Body('content') content: string,
    ) {
        return this.complaintsService.addComment(id, req.user.id, content);
    }
}
