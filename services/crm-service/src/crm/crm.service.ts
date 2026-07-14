import { Injectable } from '@nestjs/common';
import { CreateContactDto, CreateDealDto } from './dto/crm.dto';

@Injectable()
export class CrmService {
  async getContacts(tenantId: string) {
    return [
      { id: 'cnt-1', firstName: 'John', lastName: 'Doe', email: 'john@example.com', company: 'Acme Corp', isLead: false },
      { id: 'cnt-2', firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', company: 'Stark Industries', isLead: true },
    ];
  }

  async createContact(tenantId: string, dto: CreateContactDto) {
    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      ...dto,
      createdAt: new Date(),
    };
  }

  async getDeals(tenantId: string) {
    return [
      { id: 'deal-1', name: 'Acme Enterprise License', amount: 50000.00, stage: 'PROPOSAL', probability: 60, company: 'Acme Corp' },
      { id: 'deal-2', name: 'Stark Cloud Migration', amount: 120000.00, stage: 'NEGOTIATION', probability: 80, company: 'Stark Industries' },
    ];
  }

  async createDeal(tenantId: string, dto: CreateDealDto) {
    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      ...dto,
      createdAt: new Date(),
    };
  }

  async getTasks(tenantId: string) {
    return [
      { id: 'task-1', title: 'Follow up call with John', dueDate: new Date(), status: 'PENDING', contact: 'John Doe' },
      { id: 'task-2', title: 'Send proposal to Jane', dueDate: new Date(), status: 'IN_PROGRESS', contact: 'Jane Smith' },
    ];
  }
}
