import { Users } from 'src/users/entities/user.entity';
export interface ExceptionResponse {
  statusCode: number;
  message: string;
  errors?: string[] | ValidationErrorDetail[];
  timestamp: string;
  path: string;
}

export interface ValidationErrorDetail {
  field: string;
  message: string;
}

import { Request } from 'express';

export interface CustomRequest extends Request {
  user: Users; // Adjust according to your actual structure
}

export interface ShippingAddress {
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  state: string;
  country: string;
  pincode: string;
  mobileNumber1: string;
  mobileNumber2: string | null;
}
