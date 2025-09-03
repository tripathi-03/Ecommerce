import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ShippingAddress } from './entities/shipping_address.entity';
import { CreateShippingDto } from './dto/create-shipping.dto';
import { UpdateShippingDto } from './dto/update-shipping.dto';
import { CustomRequest } from '../interfaces/interfaces'; // Assuming you have a custom request type

@Injectable()
export class ShippingsService {
  constructor(
    @InjectModel(ShippingAddress)
    private readonly shippingModel: typeof ShippingAddress,
  ) {}

  async create(req: CustomRequest, createShippingDto: CreateShippingDto) {
    const userId = req.user.userId; // Extract userId from request

    // Ensure userId is set explicitly and avoid duplication
    const newShippingData: Partial<ShippingAddress> = {
      ...createShippingDto, // Spread all DTO fields
      userId, // Ensure userId is assigned explicitly
    };

    try {
      const newShipping = await this.shippingModel.create(
        newShippingData as ShippingAddress,
      );
      return newShipping;
    } catch (error) {
      console.error('Error creating shipping address:', error);
      throw new Error('Unable to create shipping address');
    }
  }

  async findAll(req: CustomRequest) {
    const userId = req.user.userId; // Extract userId from authenticated request

    const addresses = await this.shippingModel.findAll({
      where: { userId },
    });

    return addresses;
  }

  async findOne(id: string) {
    const shipping = await this.shippingModel.findByPk(id);

    if (!shipping) {
      throw new NotFoundException(`Shipping address with ID ${id} not found`);
    }

    return shipping;
  }

  async update(id: string, updateShippingDto: UpdateShippingDto) {
    const shipping = await this.findOne(id);

    await shipping.update(updateShippingDto);

    return shipping;
  }

  async remove(id: string) {
    const shipping = await this.findOne(id);

    await shipping.destroy();

    return { message: `Shipping address with ID ${id} deleted successfully` };
  }
}
