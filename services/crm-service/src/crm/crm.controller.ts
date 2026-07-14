import { Controller, Get, Post, Body, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CrmService } from './crm.service';
import { CreateContactDto, CreateDealDto } from './dto/crm.dto';

@ApiTags('crm')
@ApiBearerAuth()
@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Get('contacts')
  @ApiOperation({ summary: 'List all contacts and leads' })
  async getContacts(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.crmService.getContacts(tenantId);
  }

  @Post('contacts')
  @ApiOperation({ summary: 'Create a new contact or lead' })
  async createContact(@Req() req: any, @Body() dto: CreateContactDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.crmService.createContact(tenantId, dto);
  }

  @Get('deals')
  @ApiOperation({ summary: 'List all sales pipeline deals' })
  async getDeals(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.crmService.getDeals(tenantId);
  }

  @Post('deals')
  @ApiOperation({ summary: 'Create a new deal' })
  async createDeal(@Req() req: any, @Body() dto: CreateDealDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.crmService.createDeal(tenantId, dto);
  }

  @Get('tasks')
  @ApiOperation({ summary: 'List CRM tasks' })
  async getTasks(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.crmService.getTasks(tenantId);
  }
}
