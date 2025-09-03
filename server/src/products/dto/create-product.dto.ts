import {
  IsString,
  IsNotEmpty,
  IsDecimal,
  IsInt,
  IsBoolean,
  IsOptional,
} from 'class-validator';
import { Type, Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({
    description: 'The title of the product',
    example: 'Wireless Headphones',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: 'The price of the product',
    example: 99.99,
  })
  @IsDecimal()
  @IsNotEmpty()
  price: number;

  @ApiPropertyOptional({
    description: 'A brief description of the product',
    example: 'Noise-canceling wireless headphones with Bluetooth 5.0',
  })
  @IsString()
  @IsOptional() // Allow null/undefined if no description is provided
  description?: string;

  @ApiProperty({
    description: 'The category ID of the product',
    example: 1,
  })
  @Type(() => Number) // To ensure categoryId is transformed into a number
  @IsInt()
  @IsNotEmpty()
  categoryId: number;

  @ApiProperty({
    description: 'Product image file (multipart/form-data)',
    type: 'string',
    format: 'binary',
  })
  image: string;

  @ApiPropertyOptional({
    description: 'Stock available for the product',
    example: 50,
  })
  @Type(() => Number)
  @IsInt()
  @Transform(({ value }) => parseInt(value, 10))
  @IsOptional()
  stock: number;

  @IsBoolean()
  @IsOptional()
  isActive: boolean = true;
}
