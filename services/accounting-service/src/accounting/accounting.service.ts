import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateAccountDto, CreateJournalEntryDto } from './dto/accounting.dto';

@Injectable()
export class AccountingService {
  async getAccounts(tenantId: string) {
    return [
      { id: 'acc-1', code: '1000', name: 'Cash', type: 'ASSET', balance: 50000.00 },
      { id: 'acc-2', code: '1200', name: 'Accounts Receivable', type: 'ASSET', balance: 15000.00 },
      { id: 'acc-3', code: '2000', name: 'Accounts Payable', type: 'LIABILITY', balance: 5000.00 },
      { id: 'acc-4', code: '4000', name: 'Sales Revenue', type: 'REVENUE', balance: 120000.00 },
      { id: 'acc-5', code: '5000', name: 'Office Supplies', type: 'EXPENSE', balance: 1200.00 },
    ];
  }

  async createAccount(tenantId: string, dto: CreateAccountDto) {
    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      ...dto,
      isActive: true,
      createdAt: new Date(),
    };
  }

  async getJournals(tenantId: string) {
    return [
      { 
        id: 'je-1', 
        date: new Date(), 
        reference: 'INV-001', 
        description: 'Record sales invoice', 
        status: 'POSTED',
        total: 1500.00
      }
    ];
  }

  async createJournal(tenantId: string, dto: CreateJournalEntryDto) {
    const totalDebit = dto.lines.reduce((sum, line) => sum + Number(line.debit), 0);
    const totalCredit = dto.lines.reduce((sum, line) => sum + Number(line.credit), 0);

    if (totalDebit !== totalCredit) {
      throw new BadRequestException('Total debits must equal total credits');
    }

    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      ...dto,
      status: 'DRAFT',
      createdAt: new Date(),
    };
  }

  async getTrialBalance(tenantId: string) {
    return {
      asOfDate: new Date(),
      accounts: [
        { code: '1000', name: 'Cash', debit: 50000, credit: 0 },
        { code: '1200', name: 'Accounts Receivable', debit: 15000, credit: 0 },
        { code: '2000', name: 'Accounts Payable', debit: 0, credit: 5000 },
        { code: '4000', name: 'Sales Revenue', debit: 0, credit: 120000 },
        { code: '5000', name: 'Office Supplies', debit: 1200, credit: 0 },
      ],
      totalDebit: 66200,
      totalCredit: 125000 // Just mock data
    };
  }
}
