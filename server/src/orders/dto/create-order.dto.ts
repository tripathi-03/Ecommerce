import { IsUUID, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({
    description: 'The unique ID of the shipping address for the order',
    example: '05809066-a3dc-4a75-83bf-4b117cbb8035',
  })
  @IsUUID()
  @IsNotEmpty()
  shippingId: string;
}
