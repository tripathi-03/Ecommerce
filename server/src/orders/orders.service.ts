import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { Cart } from 'src/carts/entities/cart.entity';
import { OrderItem } from './entities/order_item.entity';
import { InjectModel } from '@nestjs/sequelize';
import { Order } from './entities/order_parent.entity';
import { ShippingAddress } from 'src/shippings/entities/shipping_address.entity';
import { PaymentService } from 'src/payments/payments.service';
import { Sequelize } from 'sequelize-typescript';
import { CartService } from 'src/carts/carts.service';
import { Transaction } from './entities/transaction.entity';
import { EmailService } from 'src/email/email.service';
import { Users } from 'src/users/entities/user.entity';
import { ShippingAddress as shippingInterface } from 'src/interfaces/interfaces';

@Injectable()
export class OrdersService {
  @InjectModel(Order) private readonly orderModel: typeof Order;
  @InjectModel(OrderItem) private readonly orderItemModel: typeof OrderItem;
  @InjectModel(Cart) private readonly cartModel: typeof Cart;
  @InjectModel(Users) private readonly userModel: typeof Users;
  @InjectModel(Transaction)
  private readonly transactionModel: typeof Transaction;
  @InjectModel(ShippingAddress)
  private readonly shippingAddressModel: typeof ShippingAddress;

  constructor(
    private readonly paymentService: PaymentService,
    private sequelize: Sequelize,
    private readonly cartService: CartService,
    private readonly emailService: EmailService,
  ) {}

  async createOrder(userId: string, createOrderDto: CreateOrderDto) {
    const transaction = await this.sequelize.transaction();
    try {
      const cartItems = await this.cartModel.findAll({
        where: { userId },
      });
      if (!cartItems.length) {
        throw new Error('Your cart is empty.');
      }
      const shipping_address = await this.shippingAddressModel.findOne({
        where: { userId, shippingId: createOrderDto.shippingId },
      });
      if (!shipping_address) {
        throw new NotFoundException('Shipping Address Not Found');
      }

      const order = await this.orderModel.create(
        {
          userId,
          totalAmount: 0, // Initial value, will be updated later
          status: 'Pending',
          shippingId: createOrderDto.shippingId, // Assuming shippingAddressId is passed in DTO
        } as Order,
        { transaction },
      );

      let totalAmount = 0;
      for (const item of cartItems) {
        // Accessing the raw data from the cart item (since it's a Sequelize instance)
        const cartItemData = item.dataValues;

        const { productId, quantity, price } = cartItemData;

        // Create order items from cart items
        const orderItem = await this.orderItemModel.create(
          {
            orderId: order.dataValues.orderId,
            productId: productId,
            quantity,
            priceAtPurchase: price,
            totalPrice: price * quantity,
          } as OrderItem,
          { transaction },
        );
        console.log();
        // Accumulate the total amount for the order
        totalAmount = totalAmount + orderItem.dataValues.totalPrice;
      }

      const paymentResponse = await this.paymentService.createPayment(
        totalAmount,
        order.orderId.toString(),
        userId,
      );
      if (!paymentResponse.success) {
        throw new Error('Payment creation failed: ' + paymentResponse.error);
      }
      await transaction.commit();
      return {
        clientSecret: paymentResponse.clientSecret,
        orderId: order.orderId,
      };
    } catch (error) {
      // Rollback the transaction if anything goes wrong
      await transaction.rollback();
      throw error; // Rethrow the error after rollback
    }
  }

  async confirmPayment(
    paymentIntentId: string,
    paymentMethodId: string,
    orderId: number,
  ) {
    const transaction = await this.sequelize.transaction(); // Start transaction
    try {
      const paymentResponse = await this.paymentService.confirmPayment(
        paymentIntentId,
        paymentMethodId,
      );

      if (!paymentResponse.success) {
        throw new Error(
          'Payment confirmation failed: ' + paymentResponse.error,
        );
      }

      // After successful payment confirmation, update order status
      const order = await this.orderModel.findByPk(orderId);
      if (!order) {
        throw new Error('Order not found');
      }
      if (!paymentResponse.paymentIntent) {
        throw new Error('Payment intent not found.');
      }
      // Update order total amount and status

      order.totalAmount = paymentResponse.paymentIntent.amount_received / 100; // Convert from cents
      order.status = 'Completed'; // Mark order as completed
      await order.save({ transaction });

      const userId = order.userId;
      const shippingId = order.shippingId;

      const shipping_address = await this.shippingAddressModel.findOne({
        where: { shippingId },
      });
      if (!shipping_address) {
        throw new Error('Please select Shipping Address');
      }
      const newShippingAddress = {
        addressLine1: shipping_address.addressLine1,
        addressLine2: shipping_address.addressLine2,
        city: shipping_address.city,
        state: shipping_address.state,
        country: shipping_address.country,
        pincode: shipping_address.pincode,
        mobileNumber1: shipping_address.mobileNumber1,
        mobileNumber2: shipping_address.mobileNumber2,
      } as shippingInterface;

      const userDetail = await this.userModel.findOne({
        where: {
          userId,
        },
      });
      if (!userDetail) {
        throw new Error('User Does not Exist');
      }
      const transactionDetail = await this.transactionModel.create(
        {
          orderId,
          stripeTransactionId: paymentResponse.paymentIntent.id,
          paymentIntentId,
          amountPaid: paymentResponse.paymentIntent.amount_received / 100,
          currency: paymentResponse.paymentIntent.currency,
          paymentStatus: paymentResponse.paymentIntent.status,
          paymentMethod: String(paymentResponse.paymentIntent.payment_method),
        } as Transaction,
        { transaction },
      );
      if (!transactionDetail) {
        console.log('There is Error');
      }

      const cartItems = await this.cartModel.findAll({
        where: { userId: order.userId },
      });

      await this.emailService.sendOrderConfirmation({
        to: userDetail.email,
        orderId,
        amountPaid: paymentResponse.paymentIntent.amount_received / 100,
        currency: paymentResponse.paymentIntent.currency,
        paymentStatus: paymentResponse.paymentIntent.status,
        items: cartItems,
        shippingAddress: newShippingAddress,
      });

      await this.cartService.destroyCart(userId); // Make sure to pass the correct userId

      await transaction.commit();

      return {
        status: 'success',
        message: 'Payment successful and order completed.',
      };
    } catch (error) {
      // Rollback the transaction if anything goes wrong
      await transaction.rollback();
      throw error; // Rethrow the error after rollback
    }
  }

  async getAllOrdersByUser(userId: string) {
    return this.orderModel.findAll({
      where: { userId }, // Filter by userId
      include: [
        {
          model: this.orderItemModel, // Include order items for detailed info
          required: false, // Optional: Include order items only if necessary
        },
      ],
    });
  }

  async confirmPaymentWebhook(
    paymentIntentId: string,
    paymentMethodId: string,
    orderId: number,
    userId: string,
    amountPaid: number,
    currency: string,
    paymentStatus: string,
  ) {
    const transaction = await this.sequelize.transaction(); // Start transaction
    try {
      // Fetch order
      const order = await this.orderModel.findByPk(orderId);
      if (!order) {
        throw new Error('Order not found');
      }

      // Update order status & amount
      order.totalAmount = amountPaid;
      order.status = 'Completed';
      await order.save({ transaction });

      // Fetch user details
      const userDetail = await this.userModel.findOne({ where: { userId } });
      if (!userDetail) {
        throw new Error('User does not exist');
      }

      // Record transaction
      await this.transactionModel.create(
        {
          orderId,
          stripeTransactionId: paymentIntentId,
          paymentIntentId,
          amountPaid,
          currency,
          paymentStatus,
          paymentMethod: String(paymentMethodId),
        } as Transaction,
        { transaction },
      );

      // Fetch cart items
      const cartItems = await this.cartModel.findAll({ where: { userId } });

      // Clear the cart
      await this.cartService.destroyCart(userId);

      const shippingId = order.shippingId;

      const shipping_address = await this.shippingAddressModel.findOne({
        where: { shippingId },
      });
      if (!shipping_address) {
        throw new Error('Please select Shipping Address');
      }
      const newShippingAddress = {
        addressLine1: shipping_address.addressLine1,
        addressLine2: shipping_address.addressLine2,
        city: shipping_address.city,
        state: shipping_address.state,
        country: shipping_address.country,
        pincode: shipping_address.pincode,
        mobileNumber1: shipping_address.mobileNumber1,
        mobileNumber2: shipping_address.mobileNumber2,
      } as shippingInterface;

      await this.emailService.sendOrderConfirmation({
        to: userDetail.email,
        orderId,
        amountPaid,
        currency,
        paymentStatus,
        items: cartItems,
        shippingAddress: newShippingAddress,
      });

      await transaction.commit();

      return {
        status: 'success',
        message: 'Payment confirmed and order updated.',
      };
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async GetAllOrder() {
    return await this.orderModel.findAll();
  }

  async getOrderItemsByOrderId(
    userId: string,
    orderId: number,
  ): Promise<OrderItem[]> {
    return await this.orderItemModel.findAll({
      where: { orderId },
    });
  }
}
