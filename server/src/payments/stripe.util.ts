import * as Stripe from 'stripe';

if (!process.env.STRIPE_PRIVATE_API_KEY) {
  throw new Error(
    'STRIPE_PRIVATE_API_KEY is not defined in environment variables.',
  );
}
const stripe = new Stripe.Stripe(process.env.STRIPE_PRIVATE_API_KEY);

export class StripeUtil {
  static async createPaymentIntent(
    amount: number,
    orderId: string,
    userId: string,
    currency: string = 'usd',
  ) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amount * 100, // Stripe expects the amount in the smallest currency unit (e.g., cents for USD)
        currency: currency,
        metadata: {
          order_id: orderId, // Add order ID
          user_id: userId, // Add user ID
        },
        automatic_payment_methods: { enabled: true },
      });

      return {
        success: true,
        clientSecret: paymentIntent.client_secret,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  static async confirmPaymentIntent(
    paymentIntentId: string,
    paymentMethodId: string,
  ) {
    try {
      const paymentIntent = await stripe.paymentIntents.confirm(
        paymentIntentId,
        {
          payment_method: paymentMethodId,
          return_url: 'https://www.google.com/',
        },
      );

      return {
        success: true,
        paymentIntent,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }
}
