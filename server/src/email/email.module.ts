import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { ProductsModule } from 'src/products/products.module';
import * as dotenv from 'dotenv';

dotenv.config(); // Load environment variables

@Module({
  imports: [ProductsModule],
  controllers: [],
  providers: [EmailService],
  exports: [EmailService],
})
export class EmailModule {}
