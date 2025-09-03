import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UpdateUserDto } from './dto/update-user.dto';
import { Users } from './entities/user.entity';
import { Role } from './entities/role.entity';
import * as bcrypt from 'bcrypt';
/* eslint-disable */
@Injectable()
export class UsersService {
  saltOrRounds = 10;
  constructor(
    @InjectModel(Users)
    private userModel: typeof Users,

    @InjectModel(Role)
    private roleModel: typeof Role,
  ) {}

  async findAll() {
    const user = await this.userModel.findAll();
    if (!user) {
      throw new NotFoundException(` No User found.`);
    }
    return user;
  }

  async findOne(userId: string) {
    const user = await this.userModel.findByPk(userId);
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found.`);
    }
    return user;
  }

  async updateByAdmin(
    userId: string,
    updateUserDto: UpdateUserDto,
  ): Promise<void> {
    const { email, password, name, roleId } = updateUserDto;
    const user = await this.userModel.findByPk(userId);
    if (!user) {
      throw new NotFoundException(`User not found with id: ${userId}`);
    }

    let hashedPassword;
    if (password) {
      hashedPassword = await bcrypt.hash(password, this.saltOrRounds); // Hash the password if provided
    }

    const updateData: typeof updateUserDto = {
      email: email,
      name: name,
      roleId: roleId,
      ...(password && { password: hashedPassword }),
    };
    await this.userModel.update(updateData, {
      where: { userId: user.userId },
      returning: true,
    });
  }

  async remove(userId: string): Promise<boolean> {
    const user = await this.userModel.findByPk(userId);
    if (user) {
      await user.destroy();
      return true;
    } else {
      if (!user) {
        throw new NotFoundException(`User with ID ${userId} not found.`);
        return false;
      }
    }
    return false;
  }

  async updateByUser(
    userId: string,
    updateUserDto: UpdateUserDto,
  ): Promise<boolean> {
    const { email, password, name } = updateUserDto;
    const user = await this.userModel.findByPk(userId);
    if (!user) {
      throw new NotFoundException(`User not found with id: ${userId}`);
    }

    let hashedPassword;
    if (password) {
      hashedPassword = await bcrypt.hash(password, this.saltOrRounds); // Hash the password if provided
    }

    const updateData: typeof updateUserDto = {
      email: email,
      name: name,
      ...(password && { password: hashedPassword }),
    };
    const updatedUser = await this.userModel.update(updateData, {
      where: { userId: user.userId },
      returning: true,
    });
    if (updatedUser) {
      return true;
    }
    return false;
  }

  async createRole(name: string) {
    if (!name) {
      throw new Error('Role name is required'); // Prevent creating a role without a name
    }
    return await this.roleModel.create({
      name: name,
    });
  }
}
