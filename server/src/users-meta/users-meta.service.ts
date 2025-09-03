import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateUsersMetaDto } from './dto/create-users-meta.dto';
import { UpdateUsersMetaDto } from './dto/update-users-meta.dto';
import { UsersMeta } from './entities/users-meta.table';
import { InjectModel } from '@nestjs/sequelize';
import { CustomRequest } from 'src/interfaces/interfaces';

@Injectable()
export class UsersMetaService {
  constructor(
    @InjectModel(UsersMeta)
    private readonly userMetaModel: typeof UsersMeta,
  ) {}
  async create(
    request: CustomRequest,
    createUsersMetaDto: CreateUsersMetaDto,
    file,
  ) {
    const userId = request.user.dataValues.userId; // Get user ID from request

    const {
      profilePic,
      district,
      state,
      mobileNumber,
      addressLine1,
      addressLine2,
      pincode,
      country,
    } = createUsersMetaDto;

    // Construct the new object with the required fields
    const newObj = {
      userId,
      profilePic: profilePic || null, // Default to null if profilePic is undefined
      addressLine1,
      addressLine2: addressLine2 || null, // Default to null if addressLine2 is undefined
      country,
      state,
      district,
      pincode,
      mobileNumber,
    };
    const newDto = { ...newObj, profilePic: file.path };

    const alreadyUserMeta = await this.userMetaModel.findOne({
      where: { userId },
    });

    if (alreadyUserMeta) {
      throw new HttpException(
        'You can only edit your user info once you have created it',
        HttpStatus.BAD_REQUEST,
      );
    }
    // Create new user meta entry in the database
    const newUserMeta = await this.userMetaModel.create(newDto as UsersMeta);
    return newUserMeta; // Return the created record
  }

  // Get one user meta by ID
  async findOne(request) {
    const userId = request.user.userId;
    const userMeta = await this.userMetaModel.findAll({ where: { userId } });
    try {
      if (!userMeta) {
        throw new Error(`UserMeta with UserID ${userId} not found`);
      }
      return userMeta;
    } catch (error) {
      throw new Error('Unable to fetch user meta');
    }
  }

  // Update a user meta record

  async update(request, updateUsersMetaDto: UpdateUsersMetaDto, file) {
    const userId = request.user.userId;

    // Find the user meta data using Sequelize
    const userMeta = await this.userMetaModel.findOne({ where: { userId } });
    const newDto = { ...updateUsersMetaDto, profilePic: file.path };
    if (!userMeta) {
      throw new HttpException('User metadata not found', HttpStatus.NOT_FOUND);
    }

    // Update the user meta with the new data
    await userMeta.update(newDto);

    // Reload the updated instance from the database
    await userMeta.reload();

    return userMeta; // Return the updated user meta
  }

  // Remove a user meta record
}
