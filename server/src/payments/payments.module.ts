import { Module } from '@nestjs/common';
import { PaymentService } from './payments.service';

import * as dotenv from 'dotenv';

dotenv.config(); // Load environment variables

@Module({
  providers: [PaymentService],
  exports: [PaymentService],
})
export class PaymentsModule {}
