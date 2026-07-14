import { Injectable, Logger } from '@nestjs/common';
import { CreateRegisterDto, StartSessionDto, CreateOrderDto } from './dto/pos.dto';

@Injectable()
export class PosService {
  private readonly logger = new Logger(PosService.name);

  async getRegisters(tenantId: string) {
    return [
      { id: 'reg-1', name: 'Main Register 1', storeId: 'store-1', status: 'OPEN' },
      { id: 'reg-2', name: 'Main Register 2', storeId: 'store-1', status: 'CLOSED' },
    ];
  }

  async createRegister(tenantId: string, dto: CreateRegisterDto) {
    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      ...dto,
      status: 'CLOSED',
      createdAt: new Date(),
    };
  }

  async startSession(tenantId: string, userId: string, dto: StartSessionDto) {
    this.logger.log(`Starting session for register ${dto.registerId}`);
    return {
      id: 'sess-123',
      tenantId,
      userId,
      ...dto,
      status: 'OPEN',
      openedAt: new Date(),
    };
  }

  async getActiveSession(tenantId: string, userId: string) {
    return {
      id: 'sess-123',
      registerId: 'reg-1',
      userId,
      openingFloat: 150.00,
      status: 'OPEN',
      openedAt: new Date(),
    };
  }

  async createOrder(tenantId: string, dto: CreateOrderDto) {
    const totalAmount = dto.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
    const finalAmount = totalAmount + dto.taxAmount - dto.discount;
    
    this.logger.log(`Processing order for session ${dto.sessionId}, Total: ${finalAmount}`);
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      ...dto,
      totalAmount: finalAmount,
      status: 'COMPLETED',
      createdAt: new Date(),
    };
  }

  async getOrders(tenantId: string) {
    return [
      { id: 'ord-1', totalAmount: 125.50, paymentType: 'CREDIT_CARD', status: 'COMPLETED', createdAt: new Date() },
      { id: 'ord-2', totalAmount: 45.00, paymentType: 'CASH', status: 'COMPLETED', createdAt: new Date() },
    ];
  }
}
