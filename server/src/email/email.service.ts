import { Injectable } from '@nestjs/common';
import * as sendgrid from '@sendgrid/mail';
import { ShippingAddress } from 'src/interfaces/interfaces';
import { ProductService } from 'src/products/products.service';

@Injectable()
export class EmailService {
  constructor(private readonly productService: ProductService) {
    const sendGridApiKey = process.env.SENDGRID_API_KEY;

    if (!sendGridApiKey) {
      throw new Error(
        'SendGrid API Key is not defined in the environment variables',
      );
    }

    sendgrid.setApiKey(sendGridApiKey);
  }

  async sendWelcomeEmail(to: string, name: string): Promise<void> {
    const msg = {
      to,
      from: 'amrishtiwari9984@gmail.com', // Use your verified SendGrid email
      subject: 'Welcome to Our Service',
      text: `Hello ${name},\n\nWelcome to our platform! We are excited to have you onboard.`,
      html: `<p>Hello ${name},</p><p>Welcome to our platform! We are excited to have you onboard.</p>`,
    };

    try {
      await sendgrid.send(msg);
      console.log('Email sent successfully');
    } catch (error) {
      console.error('Error sending email:', error);
      throw new Error('Failed to send email');
    }
  }

  async sendOrderConfirmation(orderDetails: {
    to: string;
    orderId: number;
    amountPaid: number;
    currency: string;
    paymentStatus: string;
    items: { productId: number; quantity: number; price: number }[];
    shippingAddress: ShippingAddress;
  }) {
    const shippingAddressHtml = `
    <p><strong>Shipping Address:</strong></p>
    <p>${orderDetails.shippingAddress.addressLine1},</p>
       <p>${orderDetails.shippingAddress.addressLine2},</p>
    <p>${orderDetails.shippingAddress.city}, ${orderDetails.shippingAddress.state} ${orderDetails.shippingAddress.pincode},</p>
    <p>${orderDetails.shippingAddress.country}</p>
  `;

    // Fetch product names asynchronously
    const itemsHtml = await Promise.all(
      orderDetails.items.map(async (item) => {
        const product = await this.productService.getProductById(
          item.productId,
        );
        return `<li>${product.title} - ${item.quantity} x ${item.price} ${orderDetails.currency}</li>`;
      }),
    );

    const msg = {
      to: orderDetails.to,
      from: 'amrishtiwari9984@gmail.com',
      subject: `Order Confirmation #${orderDetails.orderId}`,
      html: `
      <h2>Thank you for your order!</h2>
      <p><strong>Order ID:</strong> ${orderDetails.orderId}</p>
      <p><strong>Total Paid:</strong> ${orderDetails.amountPaid} ${orderDetails.currency}</p>
      <p><strong>Payment Status:</strong> ${orderDetails.paymentStatus}</p>
      ${shippingAddressHtml}
      <h3>Items:</h3>
      <ul>
        ${itemsHtml.join('')}
      </ul>
      <p>We'll notify you once your order is shipped.</p>
      <p>Thanks for shopping with us!</p>
    `,
    };

    try {
      console.log('Sending email:', msg);
      await sendgrid.send(msg);
      console.log('Email sent successfully');
    } catch (error) {
      console.error('Error sending email:', error);
      throw new Error('Failed to send email');
    }
  }
}
