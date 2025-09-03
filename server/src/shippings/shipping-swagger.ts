import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiNotFoundResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { CreateShippingDto } from './dto/create-shipping.dto';

export function ApiShipping() {
  return applyDecorators(
    ApiBody({
      description: 'Shipping Detail',
      type: CreateShippingDto,
    }),
    ApiOkResponse({
      schema: {
        example: {
          shippingId: '05809066-a3dc-4a75-83bf-4b117cbb8035',
          addressLine1: 'House No. 677, Sector 17',
          addressLine2: 'Near City Park',
          city: 'Chandigarh',
          state: 'Chandigarh',
          country: 'India',
          pincode: '160017',
          mobileNumber1: '+91 9876543210',
          mobileNumber2: '+91 9876543211',
          userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
          updatedAt: '2025-02-10T11:32:13.447Z',
          createdAt: '2025-02-10T11:32:13.447Z',
        },
      },
    }),
    ApiBadRequestResponse({
      schema: {
        example: {
          statusCode: 400,
          message: 'Bad Request Exception',
          errors: ['addressLine1 should not be empty'],
          timestamp: '2025-02-10T11:30:23.194Z',
          path: '/shippings',
        },
      },
    }),
  );
}

export function ApilistofAllmyAddress() {
  return applyDecorators(
    ApiOkResponse({
      description: 'List of all shipping addresses',
      schema: {
        example: [
          {
            shippingId: '05809066-a3dc-4a75-83bf-4b117cbb8035',
            addressLine1: 'House No. 677, Sector 17',
            addressLine2: 'Near City Park',
            city: 'Chandigarh',
            state: 'Chandigarh',
            country: 'India',
            pincode: '160017',
            mobileNumber1: '+91 9876543210',
            mobileNumber2: '+91 9876543211',
            userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
            createdAt: '2025-02-10T11:32:13.447Z',
            updatedAt: '2025-02-10T11:32:13.447Z',
          },
        ],
      },
    }),
  );
}

export function ApiSingleAddress() {
  return applyDecorators(
    ApiOkResponse({
      description: 'Shipping Address',
      example: {
        shippingId: '05809066-a3dc-4a75-83bf-4b117cbb8035',
        userId: '80c49bca-29ad-40ce-bc7e-16e08a334f5d',
        addressLine1: 'House No. 677, Sector 17',
        addressLine2: 'Near City Park',
        city: 'Chandigarh',
        state: 'Chandigarh',
        country: 'India',
        pincode: '160017',
        mobileNumber1: '+91 9876543210',
        mobileNumber2: '+91 9876543211',
        createdAt: '2025-02-10T11:32:13.000Z',
        updatedAt: '2025-02-10T11:32:13.000Z',
      },
    }),
    ApiNotFoundResponse({
      description: 'Shipping address not found',
      schema: {
        example: {
          statusCode: 404,
          message: 'Shipping address with ID rhryh not found',
          errors: 'Shipping address with ID rhryh not found',
          timestamp: '2025-02-10T11:39:47.895Z',
          path: '/shippings/rhryh',
        },
      },
    }),
  );
}

export function ApideleteShipping() {
  return applyDecorators(
    ApiNotFoundResponse({
      description: 'Not Found',
      schema: {
        example: {
          statusCode: 404,
          message: 'Shipping Address not found',
          errors: 'Shipping Address not found',
          timestamp: '2025-02-10T10:52:31.709Z',
          path: '/shipping/78',
        },
      },
    }),
    ApiOkResponse({
      description: 'Deleted Successfully',
      example: {
        message: `Shipping address with ID fghhfg deleted successfully`,
      },
    }),
  );
}
