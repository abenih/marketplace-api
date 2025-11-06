import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';

export class PaginationDto {
    // We use @IsOptional to allow the query param to be missing.
    // We use @Type(() => Number) because query params come in as strings 
    // and need to be converted to numbers for Mongoose.
    
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page: number = 1; // Default to page 1

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    limit: number = 10; // Default to 10 items per page
}