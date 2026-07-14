import { Module } from '@nestjs/common';
import { CrmController } from './crm/crm.controller';
import { CrmService } from './crm/crm.service';

@Module({
  imports: [],
  controllers: [CrmController],
  providers: [CrmService], // Add PrismaService in real app
})
export class AppModule {}
