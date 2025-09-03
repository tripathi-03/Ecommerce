import { IsString, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({
    description: 'The name of the category',
    example: 'Electronics',
  })
  @IsString()
  @IsNotEmpty() // Ensure name is not empty
  name: string;

  @ApiPropertyOptional({
    description: 'Optional category description',
    example: 'All electronic devices',
  })
  @IsString()
  @IsOptional()
  description?: string;
}
