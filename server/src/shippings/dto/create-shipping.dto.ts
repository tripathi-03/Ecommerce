import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateShippingDto {
  @ApiProperty({
    description: 'Primary address line',
    example: 'House No. 123, Sector 17',
  })
  @IsString()
  @IsNotEmpty()
  addressLine1: string;

  @ApiPropertyOptional({
    description: 'Additional address details (optional)',
    example: 'Near City Park',
  })
  @IsString()
  @IsOptional()
  addressLine2?: string;

  @ApiProperty({
    description: 'City of the shipping address',
    example: 'Chandigarh',
  })
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty({
    description: 'State of the shipping address',
    example: 'Chandigarh',
  })
  @IsString()
  @IsNotEmpty()
  state: string;

  @ApiProperty({
    description: 'Country of the shipping address',
    example: 'India',
  })
  @IsString()
  @IsNotEmpty()
  country: string;

  @ApiProperty({
    description: 'Postal code of the shipping address',
    example: '160017',
  })
  @IsString()
  @IsNotEmpty()
  pincode: string;

  @ApiProperty({
    description: 'Primary contact number',
    example: '+91 9876543210',
  })
  @IsString()
  @IsNotEmpty()
  mobileNumber1: string;

  @ApiPropertyOptional({
    description: 'Alternative contact number (optional)',
    example: '+91 9876543211',
  })
  @IsString()
  @IsOptional()
  mobileNumber2?: string;
}
