import {
  Controller,
  Post,
  Body,
  Param,
  Delete,
  Patch,
  Request,
  Get,
  UseGuards,
} from '@nestjs/common';
import { CartService } from './carts.service';
import { CreateCartDto as CreateCartItemDto } from './dto/create-cart.dto'; // Import DTO for creating cart item
import { Cart as CartItem } from './entities/cart.entity';
import { AuthGuard } from 'src/guard/authentication.guard';
import { ApiBearerAuth, ApiOkResponse, ApiResponse } from '@nestjs/swagger';
import {
  ApiCartResponse,
  ApiRemoveProductFromCart,
  DecreaseQuantityResponse,
  GetCartItemsResponse,
  increaseItemInCart,
} from './cart-swagger';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('carts')
export class CartsController {
  constructor(private readonly cartService: CartService) {}

  // Add product to cart
  @Post('add')
  @ApiCartResponse()
  async addProductToCart(
    @Body() createCartItemDto: CreateCartItemDto, // DTO for adding cart item
    @Request() req,
  ): Promise<CartItem> {
    return this.cartService.addProductToCart(
      req.user.userId,
      createCartItemDto,
    );
  }

  // Remove product from cart
  @Delete('remove/:productId')
  @ApiRemoveProductFromCart()
  async removeProductFromCart(
    @Param('productId') productId: number,
    @Request() req, // userId is extracted from the request object
  ): Promise<{ message: string }> {
    const userId = req.user.userId; // Extracting userId from request object
    const deleted = await this.cartService.removeProductFromCart(
      userId,
      productId,
    );
    if (deleted.message.length != 0) {
      return { message: 'Item Deleted from cart' };
    }
    return { message: 'There is Problem in Deleting the Item From Cart' };
  }

  // Increase product quantity in cart
  @Patch('increase/:productId')
  @increaseItemInCart()
  increaseQuantity(
    @Param('productId') productId: number,
    @Request() req, // userId is extracted from the request object
  ): Promise<CartItem> {
    const userId = req.user.userId; // Extracting userId from request object

    return this.cartService.increaseQuantity(userId, productId);
  }

  // Decrease product quantity in cart
  @Patch('decrease/:productId')
  @DecreaseQuantityResponse()
  async decreaseQuantity(
    @Param('productId') productId: number,
    @Request() req, // userId is extracted from the request object
  ): Promise<CartItem> {
    const userId = req.user.userId; // Extracting userId from request object
    return this.cartService.decreaseQuantity(userId, productId);
  }

  @Get()
  @GetCartItemsResponse()
  async getCartItems(@Request() req): Promise<CartItem[]> {
    const userId = req.user.userId; // Extract userId from request (Assuming authentication is in place)
    return this.cartService.getCartItems(userId);
  }

  @Get('price')
  @ApiOkResponse({
    description: 'Price',
    example: 1838,
  })
  async getCartItemsPrice(@Request() req): Promise<CartItem[] | number> {
    const userId = req.user.userId; // Extract userId from request (Assuming authentication is in place)
    return this.cartService.getTotalPrice(userId);
  }
}
