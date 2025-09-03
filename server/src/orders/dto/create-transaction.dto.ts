import { IsString, IsNumber, IsEnum, IsNotEmpty } from 'class-validator';

export class CreateTransactionDto {
  @IsNotEmpty()
  @IsNumber()
  orderId: number;

  @IsNotEmpty()
  @IsString()
  stripeTransactionId: string;

  @IsNotEmpty()
  @IsString()
  paymentIntentId: string;

  @IsNotEmpty()
  @IsNumber()
  amountPaid: number;

  @IsNotEmpty()
  @IsString()
  currency: string;

  @IsNotEmpty()
  @IsEnum(['pending', 'succeeded', 'failed', 'refunded'])
  paymentStatus: string;

  @IsNotEmpty()
  @IsString()
  paymentMethod: string;
}
