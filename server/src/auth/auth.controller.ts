import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { AuthGuard } from 'src/guard/authentication.guard';
import { ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { ApiLoginResponse, ApiLogoutDto, ApiRegister } from './auth.swagger';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiBody({
    description: 'User Register details',
    type: CreateUserDto, // 👈 Adding this to show input fields in Swagger
  })
  @ApiRegister()
  async register(@Body() createUserDto: CreateUserDto) {
    return this.authService.register(createUserDto);
  }

  @Post('login')
  @ApiBody({
    description: 'User login details',
    type: LoginDto, // 👈 Adding this to show input fields in Swagger
  })
  @ApiLoginResponse()
  async login(@Body() body: { email: string; password: string }) {
    const { email, password } = body;
    return this.authService.SignIn(email, password);
  }
  @ApiBearerAuth()
  @UseGuards(AuthGuard)
  @Post('logout')
  @ApiLogoutDto()
  async logout(@Req() req) {
    return this.authService.logout(req.user.userId);
  }
}
