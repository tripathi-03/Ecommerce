/* eslint-disable */
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ValidationError, ValidationErrorItem } from 'sequelize';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.BAD_REQUEST;
    let message = 'Something went wrong';
    let errorResponse: any = [];

    if (exception.name === 'SequelizeUniqueConstraintError') {
      status = HttpStatus.CONFLICT;
      message = 'Conflict: Unique constraint violation';
      errorResponse = exception.errors.map((err: ValidationErrorItem) => ({
        field: err.path,
        message: err.message,
      }));
    } else if (exception instanceof ValidationError) {
      status = HttpStatus.BAD_REQUEST;
      message = 'Validation Error';
      errorResponse = exception.errors.map((err: ValidationErrorItem) => ({
        field: err.path,
        message: err.message,
      }));
    } else if (exception.response?.message) {
      status = exception.getStatus
        ? exception.getStatus()
        : HttpStatus.BAD_REQUEST;
      message = exception.message || 'Validation error';
      errorResponse = exception.response.message;
    } else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Internal Server Error';
      errorResponse = exception.message || 'An unexpected error occurred';
    }

    const responseBody = {
      statusCode: status,
      message: message,
      errors: errorResponse,
      timestamp: new Date().toISOString(),
      path: request.url,
    };

    response.status(status).json(responseBody);
  }
}
