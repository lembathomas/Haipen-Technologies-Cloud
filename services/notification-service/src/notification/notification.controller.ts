import { Controller, Get, Post, Body, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { NotificationService } from './notification.service';
import { CreateTemplateDto, SendNotificationDto, ScheduleNotificationDto } from './dto/notification.dto';

@ApiTags('notifications')
@ApiBearerAuth()
@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Get('templates')
  @ApiOperation({ summary: 'List notification templates' })
  async getTemplates(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.notificationService.getTemplates(tenantId);
  }

  @Post('templates')
  @ApiOperation({ summary: 'Create a new template' })
  async createTemplate(@Req() req: any, @Body() dto: CreateTemplateDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.notificationService.createTemplate(tenantId, dto);
  }

  @Post('send')
  @ApiOperation({ summary: 'Send a notification immediately' })
  async sendNotification(@Req() req: any, @Body() dto: SendNotificationDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.notificationService.sendNotification(tenantId, dto);
  }

  @Post('schedule')
  @ApiOperation({ summary: 'Schedule a notification' })
  async scheduleNotification(@Req() req: any, @Body() dto: ScheduleNotificationDto) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.notificationService.scheduleNotification(tenantId, dto);
  }

  @Get('history')
  @ApiOperation({ summary: 'Get notification history logs' })
  async getHistory(@Req() req: any) {
    const tenantId = req?.user?.tenantId || 'mock-tenant-id';
    return this.notificationService.getHistory(tenantId);
  }
}
