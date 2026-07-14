import { Controller, Get, Post, Body, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ErpService } from './erp.service';
import { CreateProductDto, CreatePurchaseOrderDto } from './dto/erp.dto';

@ApiTags('erp')
@ApiBearerAuth()
@Controller('erp')
export class ErpController {
  constructor(private readonly erpService: ErpService) {}

  @Get('inventory/products')
  @ApiOperation({ summary: 'List all products' })
  async getProducts(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.erpService.getProducts(tenantId);
  }

  @Post('inventory/products')
  @ApiOperation({ summary: 'Create a new product' })
  async createProduct(@Req() req: any, @Body() dto: CreateProductDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.erpService.createProduct(tenantId, dto);
  }

  @Get('purchase-orders')
  @ApiOperation({ summary: 'List all purchase orders' })
  async getPurchaseOrders(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.erpService.getPurchaseOrders(tenantId);
  }

  @Post('purchase-orders')
  @ApiOperation({ summary: 'Create a purchase order' })
  async createPurchaseOrder(@Req() req: any, @Body() dto: CreatePurchaseOrderDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.erpService.createPurchaseOrder(tenantId, dto);
  }
}
