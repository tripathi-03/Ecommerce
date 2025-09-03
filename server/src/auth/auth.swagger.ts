import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiOkResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { applyDecorators } from '@nestjs/common';
import { LoginResponseDto } from './dto/login.response.dto';
import { LoginDto } from './dto/login.dto';

export function ApiLoginResponse() {
  return applyDecorators(
    ApiOkResponse({
      type: LoginResponseDto,
      description: 'User Successfully Logged In',
    }),

    ApiUnauthorizedResponse({
      description: 'Invalid Credentials',
      schema: {
        example: {
          statusCode: 401,
          message: 'Invalid Credentials',
          errors: 'Invalid Credentials',
          timestamp: '2025-02-10T05:26:18.585Z',
          path: '/auth/login',
        },
      },
    }),
  );
}

export function ApiLoginDto() {
  return applyDecorators(
    ApiOkResponse({
      type: LoginDto,
      description: 'User Successfully Logged In',
    }),

    ApiUnauthorizedResponse({
      description: 'Invalid Credentials',
    }),
  );
}

export function ApiLogoutDto() {
  return applyDecorators(
    ApiOkResponse({
      description: 'User Succesfully Logged Out',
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

export function ApiRegister() {
  return applyDecorators(
    ApiOkResponse({
      schema: {
        example: {
          email: 'divyanshu@gmail.com',
          name: 'divyanshu Tiwari',
          userId: '7334b958-5230-4b14-af47-2a045a4539de',
        },
      },
    }),
    ApiConflictResponse({
      schema: {
        example: {
          statusCode: 409,
          message: 'Conflict: Unique constraint violation',
          errors: [
            {
              field: 'email',
              message: 'email must be unique',
            },
          ],
          timestamp: '2025-02-10T05:52:19.259Z',
          path: '/auth/register',
        },
      },
    }),
    ApiBadRequestResponse({
      schema: {
        example: {
          statusCode: 400,
          message: [
            'Password must be at least 6 characters',
            'Email must be a valid email address',
          ],
          errors: [
            {
              password: 'Password must be at least 6 characters',
              email: 'Email must be a valid email address',
            },
          ],
          timestamp: '2025-02-10T05:52:19.259Z',
          path: '/auth/register',
        },
      },
    }),
  );
}
