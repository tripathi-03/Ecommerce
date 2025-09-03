import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  Res,
  UseGuards,
  Param,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { AuthGuard } from 'src/guard/authentication.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
import {
  ApiConfirmPayment,
  ApiGetOrdersResponse,
  ApiOrderBody,
} from './orders-swagger';
import Stripe from 'stripe';
import { Request, Response } from 'express';
import { OrderItem } from 'sequelize';
@ApiBearerAuth()
@Controller('orders')
export class OrdersController {
  private stripe: Stripe;
  constructor(private readonly ordersService: OrdersService) {
    this.stripe = new Stripe(
      "asjjdjjd"
    );
  }
  @Post('webhook')
  async handleStripeWebhook(@Req() req: Request, @Res() res: Response) {
    const sig = req.headers['stripe-signature'];
    const webhookSecret =
       'process.env.STRIPE_WEBHOOK_SECRET ||';
    if (!sig) {
      return res.status(400).json({ error: 'Missing Stripe signature' });
    }
    let event: Stripe.Event;
    console.log('Raw request body:', req.body);

    try {
      event = this.stripe.webhooks.constructEvent(
        req.body, // ⚠️ Raw body required
        sig,
        webhookSecret,
      );
      console.log('✅ Webhook Verified:', event.type);
    } catch (err) {
      console.error('❌ Webhook Signature Verification Failed:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // ✅ Handle Payment Success
    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      console.log('💰 Payment Received:', paymentIntent.id);
      console.log(paymentIntent.metadata, 'Payment Metadata divyanshu'); //{ user_id: '554d149c-a2e4-40ba-9c73-302409ca430a', order_id: '110' } Payment Metadata divyanshu
      const orderId = parseInt(paymentIntent.metadata?.order_id, 10);
      const paymentIntentId = paymentIntent.id;
      const paymentMethodId = paymentIntent.payment_method;
      const userId = paymentIntent.metadata.user_id;

      console.log('✅ Webhook Verified: payment_intent.succeeded');
      console.log('💰 Payment Received:', paymentIntentId);
      console.log('📦 Order ID:', orderId);
      console.log('👤 User ID:', userId);

      if (!orderId) {
        console.error('❌ Order ID missing in metadata.');
        return res.status(400).send('Order ID is required.');
      }

      await this.ordersService.confirmPaymentWebhook(
        paymentIntent.id,
        String(paymentIntent.payment_method ?? ''),
        orderId,
        userId,
        paymentIntent.amount_received / 100, // Convert cents to dollars
        paymentIntent.currency,
        paymentIntent.status,
      );

      // TODO: Update order status in DB
      console.log(`✅ Order ${orderId} marked as paid.`);
    }

    res.json({ received: true });
  }
  @UseGuards(AuthGuard)
  @Post()
  @ApiOrderBody()
  create(@Req() request, @Body() createOrderDto: CreateOrderDto) {
    const userId = request.user.userId;
    return this.ordersService.createOrder(userId, createOrderDto);
  }

  @Post('confirm-payment')
  @ApiConfirmPayment()
  confirmPayment(
    @Body()
    body: {
      paymentIntentId: string;
      paymentMethodId: string;
      orderId: number;
    },
  ) {
    return this.ordersService.confirmPayment(
      body.paymentIntentId,
      body.paymentMethodId,
      body.orderId,
    );
  }
  @UseGuards(AuthGuard)
  @Get('user')
  @ApiGetOrdersResponse()
  async getAllOrdersByUser(@Req() request) {
    const userId = request.user?.userId; // Assuming the user ID is attached to the 'user' object in the request

    if (!userId) {
      return {
        status: 'error',
        message: 'User not authenticated',
      };
    }

    try {
      const orders = await this.ordersService.getAllOrdersByUser(userId);
      return {
        status: 'success',
        data: orders,
      };
    } catch (error) {
      return {
        status: 'error',
        message: error.message,
      };
    }
  }
  @UseGuards(AuthGuard)
  @Get(':orderId')
  async getOrderItems(
    @Req() request,
    @Param('orderId') orderId: number,
  ): Promise<any> {
    const userId = request.user?.userId;
    return this.ordersService.getOrderItemsByOrderId(userId, orderId);
  }
}
