import { Controller, Get, Post, Body, Req, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PosService } from './pos.service';
import { CreateRegisterDto, StartSessionDto, CreateOrderDto } from './dto/pos.dto';

@ApiTags('pos')
@ApiBearerAuth()
@Controller('pos')
export class PosController {
  constructor(private readonly posService: PosService) {}

  @Get('registers')
  @ApiOperation({ summary: 'List all POS registers' })
  async getRegisters(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.posService.getRegisters(tenantId);
  }

  @Post('registers')
  @ApiOperation({ summary: 'Create a new POS register' })
  async createRegister(@Req() req: any, @Body() dto: CreateRegisterDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.posService.createRegister(tenantId, dto);
  }

  @Post('sessions/start')
  @ApiOperation({ summary: 'Start a new cashier session' })
  async startSession(@Req() req: any, @Body() dto: StartSessionDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    const userId = req?.user?.id || 'mock-user-id';
    return this.posService.startSession(tenantId, userId, dto);
  }

  @Get('sessions/active')
  @ApiOperation({ summary: 'Get active session for current user' })
  async getActiveSession(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    const userId = req?.user?.id || 'mock-user-id';
    return this.posService.getActiveSession(tenantId, userId);
  }

  @Post('orders')
  @ApiOperation({ summary: 'Process a new POS order/transaction' })
  async createOrder(@Req() req: any, @Body() dto: CreateOrderDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.posService.createOrder(tenantId, dto);
  }

  @Get('orders')
  @ApiOperation({ summary: 'Get recent POS orders' })
  async getOrders(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.posService.getOrders(tenantId);
  }
}
