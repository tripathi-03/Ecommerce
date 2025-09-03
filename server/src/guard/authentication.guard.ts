import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { Users } from 'src/users/entities/user.entity';

@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    console.log(request.headers.authorization);
    const token = this.extractToken(request.headers.authorization);
    console.log(token);
    if (!token) {
      throw new UnauthorizedException('Authorization token not found');
    }

    const isValid = this.validateHeaders(token);
    if (!isValid) {
      throw new UnauthorizedException('Invalid token');
    }

    const user = await Users.findOne({
      where: { token: token },
    });
    if (!user) {
      throw new UnauthorizedException('User not found for the provided token');
    }
    request['user'] = user;

    return true; // Proceed if the token is valid
  }

  private extractToken(authHeader: string): string | null {
    // Extract the token from the Authorization header
    if (authHeader && authHeader.startsWith('Bearer ')) {
      return authHeader.slice(7, authHeader.length);
    }
    return null;
  }

  private validateHeaders(token: string): boolean {
    try {
      const secret = 'fjnklsngklnsflkgnklfngjkfdngnfdkjgnkfdglkdfngkjlfdn'; // Define your secret here, or get it from environment variables
      jwt.verify(token, secret); // Verify the token using JWT

      return true; // Return true if the token is valid
    } catch (error) {
      return false; // Return false if the token is invalid or expired
    }
  }
}
