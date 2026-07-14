import { Module } from '@nestjs/common';
import { AccountingController } from './accounting/accounting.controller';
import { AccountingService } from './accounting/accounting.service';

@Module({
  imports: [],
  controllers: [AccountingController],
  providers: [AccountingService], // PrismaService here in real app
})
export class AppModule {}
