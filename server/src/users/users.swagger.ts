import { applyDecorators } from '@nestjs/common';
import {
  ApiBody,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { UpdateUserDto } from './dto/update-user.dto';

export function ApiUserResponse() {
  return applyDecorators(
    ApiForbiddenResponse({
      description: 'Forbidden Resources',
      schema: {
        example: {
          statusCode: 403,
          message: 'Forbidden resources',
          errors: 'Forbidden Resource',
          timestamp: '2025-02-10T06:20:09.883Z',
          path: '/users',
        },
      },
    }),

    ApiOkResponse({
      description: 'List of all users retrieved successfully',
      schema: {
        example: {
          statusCode: 200,
          message: 'Users retrieved successfully',
          data: [
            {
              userId: 'da35f2c1-7133-47c4-8367-7c19e4618ca0',
              name: 'John Doe',
              email: 'johndoe@gmail.com',
              createdAt: '2025-02-10T05:52:14.000Z',
              updatedAt: '2025-02-10T05:52:14.000Z',
            },
            {
              userId: 'f9a81a69-5f66-4ef1-b7b5-3e8f9b626a1b',
              name: 'Jane Doe',
              email: 'janedoe@gmail.com',
              createdAt: '2025-02-10T06:00:10.000Z',
              updatedAt: '2025-02-10T06:00:10.000Z',
            },
          ],
        },
      },
    }),

    ApiUnauthorizedResponse({
      description: 'Invalid Credentials',
      schema: {
        example: {
          statusCode: 401,
          message: 'User not found for the provided token',
          errors: 'User not found for the provided token',
          timestamp: '2025-02-10T05:26:18.585Z',
          path: '/auth/logout',
        },
      },
    }),
  );
}

export function ApiSingleUserResponse() {
  return applyDecorators(
    ApiOkResponse({
      description: 'Specific User Detail',
      schema: {
        example: {
          statusCode: 200,
          message: 'User details retrieved successfully',
          data: {
            userId: 'cb603017-f897-47e2-8a8c-a9d35e7a6d1e',
            name: 'John Doe',
            email: 'johndoe@gmail.com',
            createdAt: '2025-02-10T05:52:14.000Z',
            updatedAt: '2025-02-10T05:52:14.000Z',
          },
        },
      },
    }),
  );
}

export function UpdateUser() {
  return applyDecorators(
    ApiBody({
      description: 'Update User Detail',
      type: UpdateUserDto,
    }),
    ApiOkResponse({
      description: 'User Updated Successfully',
      schema: {
        example: {
          statusCode: 200,
          message: 'User Updated Successfully',
        },
      },
    }),
    ApiNotFoundResponse({
      description: 'User Not Found',
      schema: {
        example: {
          statusCode: 404,
          message:
            'User with ID da35f2c1-7133-47c4-8367-7c19e4618ca0 not found.',
          errors:
            'User with ID da35f2c1-7133-47c4-8367-7c19e4618ca0 not found.',
          timestamp: '2025-02-10T06:39:31.183Z',
          path: '/users/da35f2c1-7133-47c4-8367-7c19e4618ca0',
        },
      },
    }),
  );
}

export function ApideleteUser() {
  return applyDecorators(
    ApiNotFoundResponse({
      description: 'User Not Found',
      schema: {
        example: {
          statusCode: 404,
          message:
            'User with ID da35f2c1-7133-47c4-8367-7c19e4618ca0 not found.',
          errors:
            'User with ID da35f2c1-7133-47c4-8367-7c19e4618ca0 not found.',
          timestamp: '2025-02-10T06:39:31.183Z',
          path: '/users/da35f2c1-7133-47c4-8367-7c19e4618ca0',
        },
      },
    }),

    ApiOkResponse({
      description: 'User Deleted Successfully',
      schema: {
        example: {
          statusCode: 200,
          message: 'User Deleted Successfully',
        },
      },
    }),
  );
}
