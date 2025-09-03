import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthGuard } from 'src/guard/authentication.guard';
import { AuthorizationGuard } from 'src/guard/authorisation.guard';
import { Role } from 'src/decorators/roles.decorator';
import { ApiBearerAuth, ApiExcludeEndpoint } from '@nestjs/swagger';
import {
  ApideleteUser,
  ApiSingleUserResponse,
  ApiUserResponse,
  UpdateUser,
} from './users.swagger';
import { UserDto } from './dto/user-dto';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Role(['Admin'])
  @UseGuards(AuthorizationGuard)
  @ApiUserResponse()
  @Get()
  @Get()
  @Get()
  async findAll(): Promise<{
    statusCode: number;
    message: string;
    data: UserDto[];
  }> {
    const users = await this.usersService.findAll();

    const safeUsers = users.map((user) => {
      const plainUser = user.get({ plain: true });
      delete plainUser.password;
      delete plainUser.token;
      delete plainUser.roleId;
      return plainUser;
    });

    return {
      statusCode: 200,
      message: 'List of all users retrieved successfully',
      data: safeUsers,
    };
  }

  @Get(':id')
  @ApiSingleUserResponse()
  async findOne(@Param('id') id: string) {
    const user = await this.usersService.findOne(id);

    if (!user) {
      return { statusCode: 404, message: 'User Not Found' };
    }

    const { userId, name, email, createdAt, updatedAt } = user; // Extract only required fields

    return {
      statusCode: 200,
      message: 'User retrieved successfully',
      data: { userId, name, email, createdAt, updatedAt },
    };
  }

  @Patch(':id')
  @UpdateUser()
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<{ message: string }> {
    const updateduser = await this.usersService.updateByUser(id, updateUserDto);

    if (!updateduser) {
      throw new NotFoundException('User not found'); // Properly handle the case when the user is not updated
    }

    return { message: 'User Updated Successfully' };
  }

  @Role(['Admin'])
  @UseGuards(AuthorizationGuard)
  @Patch('admin/:id')
  @ApiExcludeEndpoint()
  async updatebyAdmin(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return await this.usersService.updateByAdmin(id, updateUserDto);
  }

  @Role(['Admin'])
  @UseGuards(AuthorizationGuard)
  @Delete(':id')
  @ApideleteUser()
  async remove(@Param('id') id: string) {
    const deleteduser = await this.usersService.remove(id);
    if (deleteduser) {
      return 'User Deleted Successfully';
    }
  }

  @Role(['Admin'])
  @UseGuards(AuthorizationGuard)
  @Post('role')
  @ApiExcludeEndpoint()
  createRole(@Body('name') name: string) {
    return this.usersService.createRole(name);
  }
}
