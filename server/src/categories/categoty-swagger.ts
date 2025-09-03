import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConflictResponse,
  ApiConsumes,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { CreateCategoryDto } from './dto/create-category.dto';

export function CategoryResponseApi() {
  return applyDecorators(
    ApiConsumes('application/json'),
    ApiBody({
      description: 'Create New Category',
      type: CreateCategoryDto,
    }),
    ApiCreatedResponse({
      description: 'Category created successfully',
      schema: {
        example: {
          id: 6,
          name: 'Sports',
          description: 'All Sports Accessories',
          updatedAt: '2025-02-10T08:26:44.177Z',
          createdAt: '2025-02-10T08:26:44.177Z',
        },
      },
    }),
    ApiConflictResponse({
      description: 'Conflict: Unique constraint violation',
      schema: {
        example: {
          statusCode: 409,
          message: 'Conflict: Unique constraint violation',
          errors: [
            {
              field: 'name',
              message: 'name must be unique',
            },
          ],
          timestamp: '2025-02-10T09:26:28.887Z',
          path: '/categories',
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Field Should not be empty',
      schema: {
        example: {
          statusCode: 400,
          message: 'Bad Request Exception',
          errors: ['name should not be empty'],
          timestamp: '2025-02-10T09:31:23.717Z',
          path: '/categories',
        },
      },
    }),
  );
}

export function ApiGetAllCategory() {
  return applyDecorators(
    ApiOkResponse({
      description: 'List of All Category',
      schema: {
        example: [
          {
            id: 1,
            name: "men's clothing",
            description:
              'Features a selection of fashionable and comfortable apparel for men.',
            createdAt: '2025-02-10T08:39:34.000Z',
            updatedAt: '2025-02-10T08:39:34.000Z',
          },
          {
            id: 2,
            name: "women's clothing",
            description:
              'Features a selection of fashionable and comfortable apparel for women.',
            createdAt: '2025-02-10T08:39:34.000Z',
            updatedAt: '2025-02-10T08:39:34.000Z',
          },
        ],
      },
    }),
  );
}
export function ApiGetSingleCategory() {
  return applyDecorators(
    ApiOkResponse({
      description: 'List of All Category',
      schema: {
        example: [
          {
            id: 1,
            name: "men's clothing",
            description:
              'Features a selection of fashionable and comfortable apparel for men.',
            createdAt: '2025-02-10T08:39:34.000Z',
            updatedAt: '2025-02-10T08:39:34.000Z',
          },
        ],
      },
    }),
    ApiNotFoundResponse({
      description: 'Category Not Found',
      schema: {
        example: {
          statusCode: 404,
          message: 'Category not found',
          errors: 'Category not found',
          timestamp: '2025-02-10T09:42:41.296Z',
          path: '/categories/56',
        },
      },
    }),
  );
}

export function ApiDeleteCategory() {
  return applyDecorators(
    ApiNotFoundResponse({
      description: 'Category Not Found',
      schema: {
        example: {
          statusCode: 404,
          message: 'Category not found',
          errors: 'Category not found',
          timestamp: '2025-02-10T09:42:41.296Z',
          path: '/categories/56',
        },
      },
    }),
    ApiOkResponse({
      description: 'Category deleted Successfully',
      schema: {
        example: {
          message: 'Category Deleted Successfuly',
        },
      },
    }),
  );
}

export function ApiUpdateCategory() {
  return applyDecorators(
    ApiNotFoundResponse({
      description: 'Category Not Found',
      schema: {
        example: {
          statusCode: 404,
          message: 'Category not found',
          errors: 'Category not found',
          timestamp: '2025-02-10T09:42:41.296Z',
          path: '/categories/56',
        },
      },
    }),
    ApiOkResponse({
      description: 'Category Updated Successfully',
      schema: {
        example: {
          id: 4,
          name: 'Electronics',
          description: 'All electronic devices',
          createdAt: '2025-02-10T08:42:39.000Z',
          updatedAt: '2025-02-10T10:02:52.230Z',
        },
      },
    }),
  );
}
