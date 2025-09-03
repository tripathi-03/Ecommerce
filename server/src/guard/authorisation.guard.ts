import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from 'src/decorators/roles.decorator';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthorizationGuard implements CanActivate {
  constructor(private reflector: Reflector) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const authorizationHeader = request.headers['authorization'];
    if (!authorizationHeader) {
      return false; // If there's no authorization header, deny access
    }
    const token = this.extractToken(authorizationHeader);
    if (!token) {
      return false; // If token is missing, deny access
    }
    const isValid = this.validateHeaders(token);
    if (!isValid) {
      throw new UnauthorizedException('Invalid token');
    }
    const decodedToken = jwt.verify(
      token,
      'fjnklsngklnsflkgnklfngjkfdngnfdkjgnkfdglkdfngkjlfdn',
    );

    request['user'] = decodedToken;

    const role = this.reflector.get(ROLES_KEY, context.getHandler());

    for (let i = 0; i < role.length; i++) {
      if (role[i] === request.user.roleId) {
        return true;
      }
    }

    return false;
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
      const decoded = jwt.verify(token, secret); // Verify the token using JWT

      return true; // Return true if the token is valid
    } catch (error) {
      return false; // Return false if the token is invalid or expired
    }
  }
}
