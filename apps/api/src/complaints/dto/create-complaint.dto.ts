import { IsString, IsEnum, IsOptional, IsNumber, MinLength, MaxLength } from 'class-validator';

export class CreateComplaintDto {
    @IsString()
    @MinLength(5)
    @MaxLength(200)
    title: string;

    @IsString()
    @MinLength(10)
    @MaxLength(2000)
    description: string;

    @IsEnum([
        'POTHOLE', 'WATER_SUPPLY', 'ELECTRICITY', 'GARBAGE', 'DRAINAGE',
        'STREET_LIGHT', 'ROAD_DAMAGE', 'ENCROACHMENT', 'NOISE', 'OTHER',
    ])
    category: string;

    @IsOptional()
    @IsEnum(['LOW', 'MEDIUM', 'HIGH', 'URGENT'])
    priority?: string;

    @IsString()
    @MinLength(5)
    address: string;

    @IsOptional()
    @IsNumber()
    latitude?: number;

    @IsOptional()
    @IsNumber()
    longitude?: number;

    @IsOptional()
    @IsString()
    wardId?: string;
}
