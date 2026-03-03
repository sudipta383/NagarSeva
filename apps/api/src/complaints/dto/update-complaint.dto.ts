import { IsEnum, IsOptional, IsString } from 'class-validator';

export class UpdateComplaintDto {
    @IsOptional()
    @IsEnum(['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'REJECTED'])
    status?: string;

    @IsOptional()
    @IsEnum(['LOW', 'MEDIUM', 'HIGH', 'URGENT'])
    priority?: string;

    @IsOptional()
    @IsString()
    assigneeId?: string;
}
