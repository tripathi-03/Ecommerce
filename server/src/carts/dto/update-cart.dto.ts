import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateCartDto {
  @IsString()
  @IsNotEmpty()
  userId: string; // UUID for the user who owns the cart

  @IsNumber()
  @IsNotEmpty()
  productId: number; // Product ID to be updated in the cart

  @IsOptional()
  @IsNumber()
  price?: number; // Price of the product at the time it was added to the cart (optional, if you don't want to update price, you can skip this)

  @IsOptional()
  @IsNumber()
  quantity?: number; // Quantity of the product in the cart (optional, if you want to update quantity)
}
