import { ApiProperty } from '@nestjs/swagger';

export class UserDto {
  @ApiProperty({ example: 'da35f2c1-7133-47c4-8367-7c19e4618ca0' })
  userId: string;

  @ApiProperty({ example: 'John Doe' })
  name: string;

  @ApiProperty({ example: 'johndoe@gmail.com' })
  email: string;

  @ApiProperty({ example: '2025-02-10T05:52:14.000Z' })
  createdAt: string;

  @ApiProperty({ example: '2025-02-10T05:52:14.000Z' })
  updatedAt: string;
}
