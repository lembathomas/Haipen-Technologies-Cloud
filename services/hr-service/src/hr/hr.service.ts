import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto, CreateLeaveRequestDto, RunPayrollDto } from './dto/hr.dto';

@Injectable()
export class HrService {
  async getEmployees(tenantId: string) {
    return [
      { id: 'emp-1', firstName: 'Alice', lastName: 'Freeman', jobTitle: 'Software Engineer', department: 'Engineering', status: 'ACTIVE' },
      { id: 'emp-2', firstName: 'Bob', lastName: 'Smith', jobTitle: 'HR Manager', department: 'HR', status: 'ACTIVE' },
    ];
  }

  async createEmployee(tenantId: string, dto: CreateEmployeeDto) {
    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      ...dto,
      status: 'ACTIVE',
      createdAt: new Date(),
    };
  }

  async getLeaves(tenantId: string) {
    return [
      { id: 'leave-1', employeeId: 'emp-1', type: 'VACATION', startDate: '2026-08-01', endDate: '2026-08-05', status: 'APPROVED' },
    ];
  }

  async submitLeave(tenantId: string, dto: CreateLeaveRequestDto) {
    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      ...dto,
      status: 'PENDING',
      createdAt: new Date(),
    };
  }

  async runPayroll(tenantId: string, dto: RunPayrollDto) {
    // Generate payroll records for all active employees
    return {
      message: 'Payroll run successfully initiated.',
      periodStart: dto.periodStart,
      periodEnd: dto.periodEnd,
      recordsProcessed: 2,
    };
  }
}
