import { applyDecorators } from '@nestjs/common';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { CreateOrderDto } from './dto/create-order.dto';
import { ApiBadRequestResponse, ApiNotFoundResponse } from '@nestjs/swagger';
export function ApiOrderBody() {
  return applyDecorators(
    ApiBody({
      description: 'Payload for creating a new order',
      type: CreateOrderDto,
      schema: {
        example: {
          shippingId: '05809066-a3dc-4a75-83bf-4b117cbb8035',
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Bad Request - Invalid Input',
      content: {
        'application/json': {
          example: {
            statusCode: 400,
            message: 'Bad Request Exception',
            errors: ['shippingId must be a UUID'],
            timestamp: '2025-02-10T13:58:46.682Z',
            path: '/orders',
          },
        },
      },
    }),
    ApiNotFoundResponse({
      description: 'Not Found - Shipping Address Not Found',
      content: {
        'application/json': {
          example: {
            statusCode: 404,
            message: 'Shipping Address Not Found',
            errors: 'Shipping Address Not Found',
            timestamp: '2025-02-10T14:02:43.050Z',
            path: '/orders',
          },
        },
      },
    }),
    ApiCreatedResponse({
      description: 'Order Created Successfully',
      content: {
        'application/json': {
          example: {
            clientSecret:
              'pi_3QqxaTRsJPFvYFKy0ieaUHia_secret_H5yBoyVWLwFoOIKoHzYIk1soG',
            orderId: 14,
          },
        },
      },
    }),
  );
}
export function ApiConfirmPayment() {
  return applyDecorators(
    ApiOperation({ summary: 'Confirm payment for an order' }),
    ApiBody({
      description: 'Payment details to confirm the order payment',
      schema: {
        type: 'object',
        properties: {
          paymentIntentId: {
            type: 'string',
            example: 'pi_3QqxaTRsJPFvYFKy0ieaUHia',
          },
          paymentMethodId: {
            type: 'string',
            example: 'pm_card_visa',
          },
          orderId: { type: 'number', example: 14 },
        },
      },
    }),
    ApiResponse({
      status: 201,
      description: 'Payment successful and order completed',
      content: {
        'application/json': {
          example: {
            status: 'success',
            message: 'Payment successful and order completed.',
          },
        },
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Payment confirmation failed',
      content: {
        'application/json': {
          example: {
            statusCode: 400,
            message: 'Payment confirmation failed: Invalid payment intent',
            timestamp: '2025-02-10T14:30:00.000Z',
            path: '/payments/confirm',
          },
        },
      },
    }),
    ApiResponse({
      status: 404,
      description: 'Order or User not found',
      content: {
        'application/json': {
          example: {
            statusCode: 404,
            message: 'Order not found',
            timestamp: '2025-02-10T14:30:00.000Z',
            path: '/payments/confirm',
          },
        },
      },
    }),
    ApiResponse({
      status: 500,
      description: 'Internal Server Error - Payment confirmation failure',
      content: {
        'application/json': {
          example: {
            statusCode: 500,
            message: 'Internal Server Error',
            errors:
              "Payment confirmation failed: No such PaymentMethod: 'pi_3Qqxl5RsJPFvYFKy1tBnMboH'",
            timestamp: '2025-02-10T14:15:32.757Z',
            path: '/orders/confirm-payment',
          },
        },
      },
    }),
  );
}

export function ApiGetOrdersResponse() {
  return applyDecorators(
    ApiOperation({ summary: 'Get all orders for a user' }),
    ApiResponse({
      status: 200,
      description: 'Successfully retrieved orders',
      content: {
        'application/json': {
          example: {
            status: 'success',
            data: [
              {
                orderId: 1,
                userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
                shippingId: '7212f6b8-e5ea-452d-af91-d5a58af1b7e0',
                totalAmount: '109.00',
                status: 'completed',
                createdAt: '2025-02-07T06:57:26.000Z',
                updatedAt: '2025-02-07T06:57:42.000Z',
                orderItems: [
                  {
                    orderItemId: 1,
                    orderId: 1,
                    productId: 6,
                    quantity: 1,
                    priceAtPurchase: '109.00',
                    totalPrice: '109.00',
                    createdAt: '2025-02-07T06:57:26.000Z',
                    updatedAt: '2025-02-07T06:57:26.000Z',
                  },
                ],
              },
              {
                orderId: 2,
                userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
                shippingId: '7212f6b8-e5ea-452d-af91-d5a58af1b7e0',
                totalAmount: '355.00',
                status: 'completed',
                createdAt: '2025-02-07T07:05:22.000Z',
                updatedAt: '2025-02-07T07:05:50.000Z',
                orderItems: [
                  {
                    orderItemId: 2,
                    orderId: 2,
                    productId: 6,
                    quantity: 1,
                    priceAtPurchase: '109.00',
                    totalPrice: '109.00',
                    createdAt: '2025-02-07T07:05:22.000Z',
                    updatedAt: '2025-02-07T07:05:22.000Z',
                  },
                  {
                    orderItemId: 3,
                    orderId: 2,
                    productId: 7,
                    quantity: 1,
                    priceAtPurchase: '22.00',
                    totalPrice: '22.00',
                    createdAt: '2025-02-07T07:05:22.000Z',
                    updatedAt: '2025-02-07T07:05:22.000Z',
                  },
                  {
                    orderItemId: 4,
                    orderId: 2,
                    productId: 8,
                    quantity: 4,
                    priceAtPurchase: '56.00',
                    totalPrice: '224.00',
                    createdAt: '2025-02-07T07:05:22.000Z',
                    updatedAt: '2025-02-07T07:05:22.000Z',
                  },
                ],
              },
            ],
          },
        },
      },
    }),
  );
}
