import {
  IsString,
  IsDecimal,
  IsInt,
  IsBoolean,
  IsOptional,
} from 'class-validator';
import { Type, Transform } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProductDto {
  @ApiPropertyOptional({
    description: 'The title of the product',
    example: 'Wireless Headphones',
  })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({
    description: 'The price of the product',
    example: 99.99,
  })
  @IsDecimal()
  @IsOptional()
  price?: number;

  @ApiPropertyOptional({
    description: 'A brief description of the product',
    example: 'Noise-canceling wireless headphones with Bluetooth 5.0',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    description: 'The category ID of the product',
    example: 1,
  })
  @Type(() => Number)
  @IsInt()
  @IsOptional()
  categoryId?: number;

  @ApiPropertyOptional({
    description: 'Product image file (multipart/form-data)',
    type: 'string',
    format: 'binary',
  })
  @IsOptional()
  image?: string;

  @ApiPropertyOptional({
    description: 'Stock available for the product',
    example: 50,
  })
  @Type(() => Number)
  @IsInt()
  @Transform(({ value }) => parseInt(value, 10))
  @IsOptional()
  stock?: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
