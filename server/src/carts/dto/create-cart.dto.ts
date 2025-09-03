import { IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCartDto {
  @ApiProperty({
    description: 'Product ID to be added to the cart',
    example: 101,
  })
  @IsNumber()
  @IsNotEmpty()
  productId: number;
}
