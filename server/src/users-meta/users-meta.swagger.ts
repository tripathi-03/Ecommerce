import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConsumes,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { UseInterceptors } from '@nestjs/common';
import { FileUploadInterceptor } from 'src/interceptors/file-upload.interceptor';

export function ApiUserMetaResponse() {
  return applyDecorators(
    ApiOkResponse({
      description: 'User meta data retrieved successfully',
      schema: {
        example: {
          id: 3,
          userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
          profilePic: 'uploads/1738740262469-820496065.png',
          addressLine1: 'Sector 38A Chandigarh',
          addressLine2: 'Near Santokh Hospital',
          country: 'India',
          state: 'Chandigarh',
          district: 'Chandigarh',
          pincode: '160026',
          mobileNumber: '6393956342',
          createdAt: '2025-02-04T13:28:23.000Z',
          updatedAt: '2025-02-05T07:24:22.000Z',
        },
      },
    }),

    ApiBadRequestResponse({
      description: 'Bad Request',
      schema: {
        example: {
          statusCode: 400,
          message: 'Bad Request Exception',
          errors: [
            'addressLine1 should not be empty',
            'addressLine1 must be a string',
            'country should not be empty',
            'country must be a string',
            'state should not be empty',
            'state must be a string',
            'district should not be empty',
            'district must be a string',
            'pincode should not be empty',
            'pincode must be a string',
            'mobileNumber should not be empty',
          ],
          timestamp: '2025-02-10T07:20:19.678Z',
          path: '/users-meta',
        },
      },
    }),

    ApiInternalServerErrorResponse({
      description: 'Internal Server Error',
      schema: {
        example: {
          statusCode: 500,
          message: 'Internal Server Error',
          errors: 'You can only edit your user info once you have created it',
          timestamp: '2025-02-10T07:48:48.968Z',
          path: '/users-meta',
        },
      },
    }),
  );
}

export function ApiUserMetaBody() {
  return applyDecorators(
    UseInterceptors(FileUploadInterceptor.upload('profilePic')),
    ApiConsumes('multipart/form-data'), // Specify the correct content type
    ApiBody({
      schema: {
        type: 'object',
        properties: {
          profilePic: {
            type: 'string',
            format: 'binary', // This tells Swagger it's a file input
          },
          addressLine1: { type: 'string' },
          addressLine2: { type: 'string' },
          country: { type: 'string' },
          state: { type: 'string' },
          district: { type: 'string' },
          pincode: { type: 'string' },
          mobileNumber: { type: 'string' },
        },
      },
    }),
  );
}

export function ApiUserMetaOkResponse() {
  return applyDecorators(
    ApiOkResponse({
      description: 'User meta data retrieved successfully',
      schema: {
        example: {
          id: 3,
          userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
          profilePic: 'uploads/1738740262469-820496065.png',
          addressLine1: 'Sector 38A Chandigarh',
          addressLine2: 'Near Santokh Hospital',
          country: 'India',
          state: 'Chandigarh',
          district: 'Chandigarh',
          pincode: '160026',
          mobileNumber: '6393956342',
          createdAt: '2025-02-04T13:28:23.000Z',
          updatedAt: '2025-02-05T07:24:22.000Z',
        },
      },
    }),
  );
}
