import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { UsersModule } from './users/users.module';
import { Users } from './users/entities/user.entity';
import { AuthModule } from './auth/auth.module';
import { UsersMetaModule } from './users-meta/users-meta.module';
import { CategoriesModule } from './categories/categories.module';
import { ProductsModule } from './products/products.module';
import { CartsModule } from './carts/carts.module';
import { OrdersModule } from './orders/orders.module';
import { ShippingsModule } from './shippings/shippings.module';
import { PaymentsModule } from './payments/payments.module';
import { EmailModule } from './email/email.module';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'divyanshu',
      database: 'ecommerce',
      models: [Users],
      autoLoadModels: true,
      synchronize: true,
    }),

    AuthModule,
    UsersModule,
    UsersMetaModule,
    CategoriesModule,
    ProductsModule,
    ShippingsModule,
    CartsModule,
    EmailModule,
    OrdersModule,
    PaymentsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
