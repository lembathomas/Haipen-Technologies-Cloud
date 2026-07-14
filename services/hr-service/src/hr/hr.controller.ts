import { Controller, Get, Param, Post, Body, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { HrService } from './hr.service';
import { CreateEmployeeDto, CreateLeaveRequestDto, RunPayrollDto } from './dto/hr.dto';

@ApiTags('hr')
@ApiBearerAuth()
@Controller('hr')
export class HrController {
  constructor(private readonly hrService: HrService) {}

  @Get('employees')
  @ApiOperation({ summary: 'List all employees for a tenant' })
  async getEmployees(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.hrService.getEmployees(tenantId);
  }

  @Post('employees')
  @ApiOperation({ summary: 'Onboard a new employee' })
  async createEmployee(@Req() req: any, @Body() dto: CreateEmployeeDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.hrService.createEmployee(tenantId, dto);
  }

  @Get('leaves')
  @ApiOperation({ summary: 'List leave requests' })
  async getLeaves(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.hrService.getLeaves(tenantId);
  }

  @Post('leaves')
  @ApiOperation({ summary: 'Submit a new leave request' })
  async submitLeave(@Req() req: any, @Body() dto: CreateLeaveRequestDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.hrService.submitLeave(tenantId, dto);
  }

  @Post('payroll/run')
  @ApiOperation({ summary: 'Run payroll for a specific period' })
  async runPayroll(@Req() req: any, @Body() dto: RunPayrollDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.hrService.runPayroll(tenantId, dto);
  }
}
