import { Module } from '@nestjs/common';
import { ProductService } from './products.service';
import { ProductController } from './products.controller';
import { CategoriesModule } from 'src/categories/categories.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { Product } from './entities/product.entity';
import { Category } from 'src/categories/entities/category.entity';
import { Cart } from 'src/carts/entities/cart.entity';

@Module({
  imports: [
    SequelizeModule.forFeature([Product, Category, Cart]),
    CategoriesModule,
  ],
  controllers: [ProductController],
  providers: [ProductService, Product],
  exports: [ProductService],
})
export class ProductsModule {}
