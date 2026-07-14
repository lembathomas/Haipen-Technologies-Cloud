import { Controller, Get, Param, Patch, Body, Post, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { TenantService } from './tenant.service';
import { UpdateTenantSettingsDto, AddMemberDto } from './dto/tenant.dto';

@ApiTags('tenants')
@ApiBearerAuth()
@Controller('tenants')
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get tenant details' })
  async getTenant(@Param('id') id: string) {
    return this.tenantService.getTenant(id);
  }

  @Patch(':id/settings')
  @ApiOperation({ summary: 'Update tenant branding and settings' })
  async updateSettings(@Param('id') id: string, @Body() dto: UpdateTenantSettingsDto) {
    return this.tenantService.updateSettings(id, dto);
  }

  @Get(':id/members')
  @ApiOperation({ summary: 'List all members of a tenant' })
  async getMembers(@Param('id') id: string) {
    return this.tenantService.getMembers(id);
  }

  @Post(':id/members')
  @ApiOperation({ summary: 'Add a user to a tenant' })
  async addMember(@Param('id') id: string, @Body() dto: AddMemberDto) {
    return this.tenantService.addMember(id, dto);
  }

  @Delete(':id/members/:userId')
  @ApiOperation({ summary: 'Remove a member from a tenant' })
  async removeMember(@Param('id') id: string, @Param('userId') userId: string) {
    return this.tenantService.removeMember(id, userId);
  }
}
