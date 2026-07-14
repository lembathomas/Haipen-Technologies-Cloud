import { Module } from '@nestjs/common';
import { TenantController } from './tenant/tenant.controller';
import { TenantService } from './tenant/tenant.service';

@Module({
  imports: [],
  controllers: [TenantController],
  providers: [TenantService], // Add PrismaService here in full implementation
})
export class AppModule {}
