import { Module } from '@nestjs/common';
import { ErpController } from './erp/erp.controller';
import { ErpService } from './erp/erp.service';

@Module({
  imports: [],
  controllers: [ErpController],
  providers: [ErpService], // Add PrismaService in real app
})
export class AppModule {}
