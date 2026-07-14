import { Module } from '@nestjs/common';
import { BillingController } from './billing/billing.controller';
import { BillingService } from './billing/billing.service';

@Module({
  imports: [],
  controllers: [BillingController],
  providers: [BillingService], // PrismaService and Stripe integration go here
})
export class AppModule {}
