import { Controller, Get, Post, Body, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AccountingService } from './accounting.service';
import { CreateAccountDto, CreateJournalEntryDto } from './dto/accounting.dto';

@ApiTags('accounting')
@ApiBearerAuth()
@Controller('accounting')
export class AccountingController {
  constructor(private readonly accountingService: AccountingService) {}

  @Get('accounts')
  @ApiOperation({ summary: 'List Chart of Accounts' })
  async getAccounts(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.accountingService.getAccounts(tenantId);
  }

  @Post('accounts')
  @ApiOperation({ summary: 'Create a new account' })
  async createAccount(@Req() req: any, @Body() dto: CreateAccountDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.accountingService.createAccount(tenantId, dto);
  }

  @Get('journals')
  @ApiOperation({ summary: 'List Journal Entries' })
  async getJournals(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.accountingService.getJournals(tenantId);
  }

  @Post('journals')
  @ApiOperation({ summary: 'Create a Journal Entry' })
  async createJournal(@Req() req: any, @Body() dto: CreateJournalEntryDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.accountingService.createJournal(tenantId, dto);
  }

  @Get('reports/trial-balance')
  @ApiOperation({ summary: 'Generate Trial Balance Report' })
  async getTrialBalance(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.accountingService.getTrialBalance(tenantId);
  }
}
