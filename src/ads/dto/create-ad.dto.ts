import { 
    IsNotEmpty, 
    IsString, 
    IsNumber, 
    IsUrl, 
    Min, 
    IsEnum, 
    IsOptional,
    MinLength,
    ValidateNested // <-- CRUCIAL for nested validation
} from 'class-validator';
import { Type } from 'class-transformer'; // <-- CRUCIAL for nested transformation
import { AdStatus } from '../schemas/ad.schema';

// ----------------------------------------------------------------------
// 1. PRODUCT FIELDS DTO
// ----------------------------------------------------------------------
export class ProductFieldsDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    name: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(10)
    description: string;

    @IsString()
    @IsNotEmpty()
    category: string;

    @IsNumber()
    @Min(0.01)
    @Type(() => Number)
    price: number;

    @IsString()
    @IsNotEmpty()
    @IsUrl()
    imageUrl: string;

    @IsNumber()
    @Min(0)
    @Type(() => Number)
    stockQuantity: number;
}


// ----------------------------------------------------------------------
// 2. MAIN CREATE AD DTO (Corrected)
// ----------------------------------------------------------------------
// This is the correct, single definition of CreateAdDto
export class CreateAdDto {
    @IsNotEmpty()
    @ValidateNested() 
    @Type(() => ProductFieldsDto) 
    product: ProductFieldsDto; 

    @IsOptional()
    @IsEnum(AdStatus)
    status?: AdStatus;
}