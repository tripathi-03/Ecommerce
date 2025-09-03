import {
  IsString,
  IsEmail,
  MaxLength,
  MinLength,
  IsUUID,
  IsOptional,
} from 'class-validator';
import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'John Doe', description: 'Full name of the user' })
  @MaxLength(20)
  @IsString()
  name: string;
  @ApiProperty({ example: 'johndoe@gmail.com', description: 'User email' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'P@ssw0rd!', description: 'User password' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiHideProperty()
  @IsOptional()
  @IsUUID()
  readonly roleId?: string;
}
