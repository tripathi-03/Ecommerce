import { IsUUID } from 'class-validator';

export class UserResponseDto {
  email: string;
  name: string;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsUUID()
  userId: string;
}
