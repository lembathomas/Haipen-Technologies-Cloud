import { Module } from '@nestjs/common';
import { HrController } from './hr/hr.controller';
import { HrService } from './hr/hr.service';

@Module({
  imports: [],
  controllers: [HrController],
  providers: [HrService], // PrismaService here in real app
})
export class AppModule {}
