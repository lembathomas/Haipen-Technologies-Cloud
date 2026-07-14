import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateEmployeeDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  email!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  jobTitle!: string;

  @ApiProperty()
  @IsNumber()
  salary!: number;

  @ApiProperty()
  @IsDateString()
  hireDate!: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  departmentId?: string;
}

export class CreateLeaveRequestDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  employeeId!: string;

  @ApiProperty({ enum: ['SICK', 'VACATION', 'MATERNITY', 'UNPAID'] })
  @IsEnum(['SICK', 'VACATION', 'MATERNITY', 'UNPAID'])
  type!: 'SICK' | 'VACATION' | 'MATERNITY' | 'UNPAID';

  @ApiProperty()
  @IsDateString()
  startDate!: string;

  @ApiProperty()
  @IsDateString()
  endDate!: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  reason?: string;
}

export class RunPayrollDto {
  @ApiProperty()
  @IsDateString()
  periodStart!: string;

  @ApiProperty()
  @IsDateString()
  periodEnd!: string;
}
