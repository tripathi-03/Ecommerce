import { MiddlewareConsumer, Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { SequelizeModule } from '@nestjs/sequelize'; // Import SequelizeModule
import { Order } from './entities/order_parent.entity'; // Import the Order model
import { OrderItem } from './entities/order_item.entity'; // Import the OrderItem model
import { Cart as CartItem } from '../carts/entities/cart.entity'; // Import CartItem model (if needed)
import { ShippingAddress } from '../shippings/entities/shipping_address.entity'; // Import ShippingAddress model (if needed)
import { PaymentsModule } from 'src/payments/payments.module';
import { CartsModule } from 'src/carts/carts.module';
import { Transaction } from './entities/transaction.entity';
import { EmailModule } from 'src/email/email.module';
import { UsersModule } from 'src/users/users.module';
import { ShippingsModule } from 'src/shippings/shippings.module';
import { RawBodyMiddleware } from 'src/middleware/middleware-Raw';

@Module({
  imports: [
    SequelizeModule.forFeature([
      Order,
      OrderItem,
      CartItem,
      ShippingAddress,
      Transaction,
    ]),
    PaymentsModule, // Register models here,
    CartsModule,
    EmailModule,
    UsersModule,
    ShippingsModule,
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
