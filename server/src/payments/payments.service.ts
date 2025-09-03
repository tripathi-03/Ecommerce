import { Injectable } from '@nestjs/common';
import { StripeUtil } from './stripe.util';

@Injectable()
export class PaymentService {
  async createPayment(totalAmount: number, orderId: string, userId: string) {
    const paymentResponse = await StripeUtil.createPaymentIntent(
      totalAmount,
      orderId,
      userId,
    );

    if (paymentResponse.success) {
      return {
        success: true,
        clientSecret: paymentResponse.clientSecret,
      };
    } else {
      return {
        success: false,
        error: paymentResponse.error,
      };
    }
  }

  async confirmPayment(paymentIntentId: string, paymentMethodId: string) {
    const paymentResponse = await StripeUtil.confirmPaymentIntent(
      paymentIntentId,
      paymentMethodId,
    );

    if (paymentResponse.success) {
      return {
        success: true,
        paymentIntent: paymentResponse.paymentIntent,
      };
    } else {
      return {
        success: false,
        error: paymentResponse.error,
      };
    }
  }
}
