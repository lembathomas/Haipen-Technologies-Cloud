import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsHexColor, IsOptional, IsString, IsUrl } from 'class-validator';

export class UpdateTenantSettingsDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  customDomain?: string;

  @ApiProperty({ required: false })
  @IsUrl()
  @IsOptional()
  logoUrl?: string;

  @ApiProperty({ required: false })
  @IsHexColor()
  @IsOptional()
  primaryColor?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  timezone?: string;
}

export class AddMemberDto {
  @ApiProperty()
  @IsString()
  userId!: string;

  @ApiProperty({ enum: ['OWNER', 'ADMIN', 'MEMBER', 'GUEST'] })
  @IsEnum(['OWNER', 'ADMIN', 'MEMBER', 'GUEST'])
  role!: 'OWNER' | 'ADMIN' | 'MEMBER' | 'GUEST';
}
