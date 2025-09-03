import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import getRawBody from 'raw-body';

@Injectable()
export class RawBodyMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('RawBodyMiddleware hit!');
    console.log('Request received:', req.method, req.originalUrl);
    console.log('Request Headers:', req.headers);

    getRawBody(req, { encoding: true }, (err, body) => {
      if (err) {
        console.error('Error reading raw body:', err); // Log error if something goes wrong
        return next(err);
      }

      req['rawBody'] = body; // Store the raw body in the request
      console.log('Raw body stored in request:', req['rawBody']); // This should now print the raw body

      next();
    });
  }
}
