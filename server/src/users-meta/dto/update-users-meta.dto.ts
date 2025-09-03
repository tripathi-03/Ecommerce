import { IsString, IsOptional, IsNotEmpty } from 'class-validator';

export class UpdateUsersMetaDto {
  @IsString()
  @IsOptional()
  profilePic?: string;

  @IsString()
  @IsNotEmpty()
  addressLine1!: string;

  @IsString()
  @IsOptional()
  addressLine2?: string;

  @IsString()
  @IsNotEmpty()
  country!: string;

  @IsString()
  @IsNotEmpty()
  state!: string;

  @IsString()
  @IsNotEmpty()
  district!: string;

  @IsString()
  @IsNotEmpty()
  pincode!: string;

  @IsNotEmpty()
  mobileNumber!: string;
}
