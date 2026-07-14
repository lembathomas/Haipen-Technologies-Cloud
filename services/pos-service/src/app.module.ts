import { Module } from '@nestjs/common';
import { PosController } from './pos/pos.controller';
import { PosService } from './pos/pos.service';

@Module({
  imports: [],
  controllers: [PosController],
  providers: [PosService], // Add PrismaService in real app
})
export class AppModule {}
