import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { CreateCartDto } from './dto/create-cart.dto';

export function ApiCartResponse() {
  return applyDecorators(
    ApiBody({
      description: 'Add to Cart',
      type: CreateCartDto,
    }),
    ApiCreatedResponse({
      description: 'Item Added To Cart',
      schema: {
        example: {
          id: 20,
          userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
          productId: 9,
          price: '99.99',
          quantity: 1,
          updatedAt: '2025-02-10T12:42:51.466Z',
          createdAt: '2025-02-10T12:42:51.466Z',
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Item Already Added to Cart',
      schema: {
        example: {
          statusCode: 400,
          message: 'Product already added to cart',
          errors: 'Product already added to cart',
          timestamp: '2025-02-10T12:45:37.147Z',
          path: '/carts/add',
        },
      },
    }),

    ApiNotFoundResponse({
      description: 'Product Not Found',
      schema: {
        example: {
          statusCode: 404,
          message: 'Product not found',
          errors: 'Product not found',
          timestamp: '2025-02-10T12:47:11.648Z',
          path: '/carts/add',
        },
      },
    }),
  );
}

export function ApiRemoveProductFromCart() {
  return applyDecorators(
    ApiNotFoundResponse({
      description: ' Not Found',
      schema: {
        example: {
          statusCode: 404,
          message: 'Cart item not found',
          errors: 'Cart item not found',
          timestamp: '2025-02-10T12:51:49.077Z',
          path: '/carts/remove/3455',
        },
      },
    }),
    ApiOkResponse({
      description: 'Item Removed From Cart',
      schema: {
        example: {
          message: 'Item Delted from Cart',
        },
      },
    }),
  );
}

export function increaseItemInCart() {
  return applyDecorators(
    ApiOkResponse({
      description: 'Quanity is Increased by 1',
      schema: {
        example: {
          id: 24,
          userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
          productId: 8,
          price: 56,
          quantity: 3,
          createdAt: '2025-02-10T13:12:42.000Z',
          updatedAt: '2025-02-10T13:14:42.729Z',
        },
      },
    }),
    ApiNotFoundResponse({
      description: ' Not Found',
      schema: {
        example: {
          statusCode: 404,
          message: 'Cart item not found',
          errors: 'Cart item not found',
          timestamp: '2025-02-10T12:51:49.077Z',
          path: '/carts/increase/3455',
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Not enough stock available',
      schema: {
        example: {
          statusCode: 400,
          message: 'Not enough stock available',
          errors: 'Not enough stock available',
          timestamp: '2025-02-10T12:31:37.618Z',
          path: '/carts/increase/55',
        },
      },
    }),
  );
}

export function DecreaseQuantityResponse() {
  return applyDecorators(
    ApiOkResponse({
      description: 'Successfully decreased quantity of the cart item',
      schema: {
        example: {
          id: 15,
          userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
          productId: 101,
          quantity: 1,
          createdAt: '2025-02-10T11:45:38.000Z',
          updatedAt: '2025-02-10T12:02:44.000Z',
        },
      },
    }),
    ApiNotFoundResponse({
      description: 'Cart item not found',
      schema: {
        example: {
          statusCode: 404,
          message: 'Cart item not found',
          errors: 'Cart item not found',
          timestamp: '2025-02-10T12:45:37.618Z',
          path: '/carts/decrease',
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Quantity cannot be less than 1',
      schema: {
        example: {
          statusCode: 400,
          message: 'Quantity cannot be less than 1',
          errors: 'Quantity cannot be less than 1',
          timestamp: '2025-02-10T12:45:37.618Z',
          path: '/carts/decrease',
        },
      },
    }),
  );
}

export function GetCartItemsResponse() {
  return applyDecorators(
    ApiOkResponse({
      description: 'Successfully retrieved cart items',
      schema: {
        example: [
          {
            id: 11,
            userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
            productId: 6,
            price: 109,
            quantity: 1,
            createdAt: '2025-02-07T09:51:38.000Z',
            updatedAt: '2025-02-07T09:51:38.000Z',
          },
          {
            id: 20,
            userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
            productId: 9,
            price: 100,
            quantity: 1,
            createdAt: '2025-02-10T12:42:51.000Z',
            updatedAt: '2025-02-10T12:42:51.000Z',
          },
          {
            id: 21,
            userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
            productId: 7,
            price: 22,
            quantity: 1,
            createdAt: '2025-02-10T12:48:40.000Z',
            updatedAt: '2025-02-10T12:48:40.000Z',
          },
          {
            id: 24,
            userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
            productId: 8,
            price: 56,
            quantity: 1,
            createdAt: '2025-02-10T13:12:42.000Z',
            updatedAt: '2025-02-10T13:27:11.000Z',
          },
        ],
      },
    }),
  );
}
