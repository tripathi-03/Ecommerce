import {
  HttpStatus,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { Users } from 'src/users/entities/user.entity';
import { UserResponseDto } from './dto/user.response.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  saltOrRounds = 10;

  constructor(
    @InjectModel(Users)
    private readonly userModel: typeof Users,
    private jwtService: JwtService,
  ) {}

  async register(createUserDto: CreateUserDto) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const hash: string = await bcrypt.hash(
      createUserDto.password,
      this.saltOrRounds,
    );
    const user = await this.userModel.create({
      email: createUserDto.email,
      name: createUserDto.name,
      password: hash,
      roleId: '256f7df9-41b7-48ac-aca4-6ebc774d5ad6',
    });
    const userResponse = new UserResponseDto();
    userResponse.email = user.email;
    userResponse.name = user.name;
    userResponse.userId = user.userId;
    return userResponse;
  }

  async SignIn(email: string, password: string) {
    const user = await this.userModel.findOne({
      where: {
        email: email,
      },
    });
    if (!user) {
      throw new NotFoundException({
        statusCode: HttpStatus.NOT_FOUND,
        message: 'User Not Found', // High-level error message
      });
    }
    const hash = user.password;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const isMatch = await bcrypt.compare(password, hash);
    if (!isMatch) {
      throw new UnauthorizedException({
        statusCode: HttpStatus.UNAUTHORIZED,
        message: 'Invalid Credentials',
        errors: 'The password you entered is incorrect.',
      });
    }
    const access_token = await this.jwtService.signAsync({
      email: user.email,
      name: user.name,
      roleId: user.roleId,
    });
    await this.userModel.update(
      { token: access_token }, // Updating token column
      { where: { userId: user.userId } }, // Updating the correct user
    );
    return {
      statusCode: HttpStatus.OK,
      message: 'Successfully logged in',
      data: {
        email: user.email,
        userId: user.userId,
      },
      acess_token: access_token,
    };
  }

  async logout(userId: string) {
    await this.userModel.update({ token: null }, { where: { userId } });
    return 'Successfully Logged out';
  }
}
