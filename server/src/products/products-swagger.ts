import { applyDecorators, UseInterceptors } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConsumes,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiQuery,
} from '@nestjs/swagger';
import { CreateProductDto } from './dto/create-product.dto';
import { FileUploadInterceptor } from 'src/interceptors/file-upload.interceptor';
import { UpdateProductDto } from './dto/update-product.dto';

export function ApiProductResponse() {
  return applyDecorators(
    UseInterceptors(FileUploadInterceptor.upload('image')),
    ApiConsumes('multipart/form-data'), // Specify the correct content type
    ApiBody({
      type: CreateProductDto,
    }),
    ApiCreatedResponse({
      description: 'Produt Created Successfully',
      schema: {
        example: {
          isActive: true,
          id: 9,
          title: 'Wireless Headphones',
          price: '99.99',
          description: 'Noise-canceling wireless headphones with Bluetooth 5.0',
          categoryId: '4',
          image: 'uploads/1739183735705-11338387.jpeg',
          stock: '50',
          updatedAt: '2025-02-10T10:35:35.720Z',
          createdAt: '2025-02-10T10:35:35.720Z',
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Bad Request Exception',
      schema: {
        example: {
          statusCode: 400,
          message: 'Bad Request Exception',
          errors: ['isActive must be a boolean value'],
          timestamp: '2025-02-10T10:22:01.616Z',
          path: '/products',
        },
      },
    }),
  );
}

export function ApiListallofProducts() {
  return applyDecorators(
    ApiQuery({
      name: 'name',
      required: false,
      description: 'Filter products by name (case-insensitive search)',
      example: 'Laptop',
    }),
    ApiQuery({
      name: 'minPrice',
      required: false,
      description: 'Filter products with a minimum price',
      example: 5000,
    }),
    ApiQuery({
      name: 'maxPrice',
      required: false,
      description: 'Filter products with a maximum price',
      example: 50000,
    }),
    ApiQuery({
      name: 'categoryId',
      required: false,
      description: 'Filter products by category ID',
      example: 3,
    }),
    ApiQuery({
      name: 'sortBy',
      required: false,
      description:
        'Sort products by a field (allowed: price, createdAt, updatedAt)',
      example: 'price',
    }),
    ApiQuery({
      name: 'sortOrder',
      required: false,
      description: 'Sorting order: ASC (low to high) or DESC (high to low)',
      example: 'DESC',
    }),

    ApiQuery({
      name: 'limit',
      required: false,
      description: 'Number of items per page (default: 10)',
      example: 10,
    }),
    ApiQuery({
      name: 'page',
      required: false,
      description: 'Page number for pagination (default: 1)',
      example: 1,
    }),

    ApiOkResponse({
      description: 'List of All Products',
      schema: {
        example: [
          {
            id: 6,
            title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
            price: 109.0,
            description:
              'Your perfect pack for everyday use and walks in the forest',
            categoryId: 1,
            image: 'uploads/1738755938242-968636882.jpg',
            stock: 9,
            isActive: true,
            createdAt: '2025-02-05T11:45:38.000Z',
            updatedAt: '2025-02-07T10:02:44.000Z',
            category: {
              id: 1,
              name: "men's clothing",
              description:
                'Features a selection of fashionable and comfortable apparel for men.',
              createdAt: '2025-02-10T08:39:34.000Z',
              updatedAt: '2025-02-10T08:39:34.000Z',
            },
          },
          {
            id: 7,
            title: 'Mens Casual Premium Slim Fit T-Shirts',
            price: 22.3,
            description:
              'Slim-fitting style, contrast raglan long sleeve, three-button henley placket',
            categoryId: 1,
            image: 'uploads/1738911693170-278421004.jpg',
            stock: 9,
            isActive: true,
            createdAt: '2025-02-07T07:01:33.000Z',
            updatedAt: '2025-02-07T12:19:44.000Z',
            category: {
              id: 1,
              name: "men's clothing",
              description:
                'Features a selection of fashionable and comfortable apparel for men.',
              createdAt: '2025-02-10T08:39:34.000Z',
              updatedAt: '2025-02-10T08:39:34.000Z',
            },
          },
        ],
      },
    }),
  );
}

export function ApisingleProduct() {
  return applyDecorators(
    ApiNotFoundResponse({
      description: 'Not Found',
      schema: {
        example: {
          statusCode: 404,
          message: 'Product not found',
          errors: 'Product not found',
          timestamp: '2025-02-10T10:52:31.709Z',
          path: '/products/78',
        },
      },
    }),
    ApiOkResponse({
      description: 'Detail of Products',
      schema: {
        example: {
          id: 7,
          title: 'Mens Casual Premium Slim Fit T-Shirts',
          price: '22.30',
          description:
            'Slim-fitting style, contrast raglan long sleeve, three-button henley placket',
          categoryId: 1,
          image: 'uploads/1738911693170-278421004.jpg',
          stock: 9,
          isActive: true,
          createdAt: '2025-02-07T07:01:33.000Z',
          updatedAt: '2025-02-07T12:19:44.000Z',
          category: {
            id: 1,
            name: "men's clothing",
            description:
              'Features a selection of fashionable and comfortable apparel for men.',
            createdAt: '2025-02-10T08:39:34.000Z',
            updatedAt: '2025-02-10T08:39:34.000Z',
          },
        },
      },
    }),
  );
}

export function ProductUpdation() {
  return applyDecorators(
    UseInterceptors(FileUploadInterceptor.upload('image')),
    ApiConsumes('multipart/form-data'), // Specify the correct content type
    ApiBody({
      type: UpdateProductDto,
    }),
    ApiNotFoundResponse({
      description: 'Not Found',
      schema: {
        example: {
          statusCode: 404,
          message: 'Product not found',
          errors: 'Product not found',
          timestamp: '2025-02-10T10:52:31.709Z',
          path: '/products/78',
        },
      },
    }),
    ApiOkResponse({
      description: 'product Updated Successfully',
      schema: {
        example: {
          id: 9,
          title: 'Wireless Headphones',
          price: '99.99',
          description: 'Noise-canceling wireless headphones with Bluetooth 5.0',
          categoryId: '1',
          image: 'gdhfhtty/rgmegtg/regjiotg',
          stock: '50',
          isActive: true,
          createdAt: '2025-02-10T10:35:35.000Z',
          updatedAt: '2025-02-10T11:03:25.233Z',
        },
      },
    }),
  );
}

export function ApideleteProduct() {
  return applyDecorators(
    ApiNotFoundResponse({
      description: 'Not Found',
      schema: {
        example: {
          statusCode: 404,
          message: 'Product not found',
          errors: 'Product not found',
          timestamp: '2025-02-10T10:52:31.709Z',
          path: '/products/78',
        },
      },
    }),
    ApiOkResponse({
      description: 'Deleted Successfully',
      example: {},
    }),
  );
}
