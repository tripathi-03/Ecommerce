import {
  IsString,
  IsEmail,
  MaxLength,
  MinLength,
  IsUUID,
  IsOptional,
} from 'class-validator';

import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiProperty({ example: 'John Doe', description: 'Full name of the user' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  name?: string;

  @ApiProperty({ example: 'johndoe@gmail.com', description: 'User email' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ example: 'P@ssw0rd!', description: 'User password' })
  @IsOptional()
  @IsString()
  @MinLength(6)
  password?: string;

  @ApiHideProperty()
  @IsOptional()
  @IsUUID()
  readonly roleId?: string;
}
