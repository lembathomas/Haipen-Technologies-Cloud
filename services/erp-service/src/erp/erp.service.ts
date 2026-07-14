import { Injectable } from '@nestjs/common';
import { CreateProductDto, CreatePurchaseOrderDto } from './dto/erp.dto';

@Injectable()
export class ErpService {
  async getProducts(tenantId: string) {
    return [
      { id: 'prod-1', sku: 'LAP-001', name: 'Pro Laptop 15"', price: 1299.00, cost: 900.00 },
      { id: 'prod-2', sku: 'MOU-002', name: 'Wireless Mouse', price: 49.00, cost: 20.00 },
    ];
  }

  async createProduct(tenantId: string, dto: CreateProductDto) {
    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      ...dto,
      createdAt: new Date(),
    };
  }

  async getPurchaseOrders(tenantId: string) {
    return [
      { id: 'po-1', poNumber: 'PO-1001', supplierId: 'sup-1', orderDate: new Date(), status: 'APPROVED', totalAmount: 4500.00 },
    ];
  }

  async createPurchaseOrder(tenantId: string, dto: CreatePurchaseOrderDto) {
    const totalAmount = dto.lines.reduce((sum, line) => sum + (line.quantity * line.unitPrice), 0);
    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      poNumber: `PO-${Math.floor(Math.random() * 10000)}`,
      ...dto,
      totalAmount,
      status: 'DRAFT',
      createdAt: new Date(),
    };
  }
}
