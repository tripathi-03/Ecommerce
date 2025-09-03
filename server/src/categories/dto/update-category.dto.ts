import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsNotEmpty } from 'class-validator';

export class UpdateCategoryDto {
  @ApiProperty({
    description: 'The name of the category',
    example: 'Electronics',
  })
  @IsString()
  @IsOptional()
  @IsNotEmpty() // Ensure name is not empty
  name?: string;

  @ApiPropertyOptional({
    description: 'Optional category description',
    example: 'All electronic devices',
  })
  @IsString()
  @IsOptional()
  description?: string;
}
