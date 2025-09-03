import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Cart as CartItem } from './entities/cart.entity'; // Assuming you have CartItem model
import { Product } from '../products/entities/product.entity'; // Assuming you have Product model
import { CreateCartDto as CreateCartItemDto } from './dto/create-cart.dto'; // Import DTO for creating cart item
import { where } from 'sequelize';

@Injectable()
export class CartService {
  constructor(
    @InjectModel(CartItem) private readonly cartItemModel: typeof CartItem,
    @InjectModel(Product) private readonly productModel: typeof Product,
  ) {}

  // Add product to cart
  async addProductToCart(
    userId: string,
    createCartItemDto: CreateCartItemDto, // Using DTO for adding items
  ): Promise<CartItem> {
    // Check if the product already exists in the cart for this user
    const existingCartItem = await this.cartItemModel.findOne({
      where: { userId, productId: createCartItemDto.productId },
    });

    if (existingCartItem) {
      throw new BadRequestException('Product already added to cart');
    }

    // Check if product exists and has sufficient stock
    const product = await this.productModel.findByPk(
      createCartItemDto.productId,
    );
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    if (product.stock < 1) {
      throw new BadRequestException('Not enough stock available');
    }

    // Create the new cart item
    const newCartItem = await this.cartItemModel.create({
      userId,
      productId: createCartItemDto.productId,
      price: product.price,
      quantity: 1,
    } as CartItem);

    // Optionally, reduce the stock of the product
    product.stock -= 1;
    await product.save();

    return newCartItem;
  }

  // Remove product from cart
  async removeProductFromCart(
    userId: string,
    productId: number,
  ): Promise<{ message: string }> {
    const cartItem = await this.cartItemModel.findOne({
      where: { userId, productId },
    });

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    // Restore the stock of the product before deletion
    const product = await this.productModel.findByPk(productId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    product.stock += cartItem.quantity;
    await product.save();

    // Delete the cart item
    await cartItem.destroy();
    return { message: 'Item Deleted From Cart' };
  }

  // Increase quantity (up to stock limit)
  async increaseQuantity(userId: string, productId: number): Promise<CartItem> {
    const cartItem = await this.cartItemModel.findOne({
      where: { userId, productId },
    });

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    const product = await this.productModel.findByPk(productId);

    // Check if there is enough stock available
    if (!product || product.stock < cartItem.quantity + 1) {
      throw new BadRequestException('Not enough stock available');
    }

    // Update the cart item quantity
    cartItem.quantity += 1;
    await cartItem.save();

    // Update the product stock
    product.stock -= 1;
    await product.save();

    return cartItem;
  }

  // Decrease quantity (down to 1)
  async decreaseQuantity(userId: string, productId: number): Promise<CartItem> {
    const cartItem = await this.cartItemModel.findOne({
      where: { userId, productId },
    });

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    // Decrease the quantity, but not below 1
    if (cartItem.quantity <= 1) {
      throw new BadRequestException('Quantity cannot be less than 1');
    }

    // Update the cart item quantity
    cartItem.quantity -= 1;
    await cartItem.save();

    // Update the product stock
    const product = await this.productModel.findByPk(productId);
    if (product) {
      product.stock += 1;
      await product.save();
    }

    return cartItem;
  }

  async getCartItems(userId: string): Promise<CartItem[]> {
    return this.cartItemModel.findAll({
      where: { userId },
      include: { all: true }, // Optionally include related models like Product
    });
  }

  async destroyCart(userId: string): Promise<void> {
    await this.cartItemModel.destroy({
      where: { userId },
    });
  }

  async getTotalPrice(userId: string): Promise<CartItem[] | number> {
    let price = 0;
    const cartItemDataForPrice = await this.cartItemModel.findAll({
      where: { userId },
    });
    cartItemDataForPrice.forEach((item) => {
      price += item.price * item.quantity;
    });

    return price;
  }
}
