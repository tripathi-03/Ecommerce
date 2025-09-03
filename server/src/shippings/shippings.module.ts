import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ShippingsService } from './shippings.service';
import { ShippingsController } from './shippings.controller';
import { ShippingAddress } from './entities/shipping_address.entity';

@Module({
  imports: [SequelizeModule.forFeature([ShippingAddress])],
  controllers: [ShippingsController],
  providers: [ShippingsService],
  exports: [SequelizeModule],
})
export class ShippingsModule {}
