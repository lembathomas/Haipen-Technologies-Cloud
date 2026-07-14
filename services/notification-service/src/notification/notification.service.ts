import { Injectable, Logger } from '@nestjs/common';
import { CreateTemplateDto, SendNotificationDto, ScheduleNotificationDto } from './dto/notification.dto';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  async getTemplates(tenantId: string) {
    return [
      { id: 'tpl-1', name: 'Welcome Email', channel: 'EMAIL', subject: 'Welcome to Haipen', variables: ['userName'] },
      { id: 'tpl-2', name: 'OTP SMS', channel: 'SMS', body: 'Your code is {{code}}', variables: ['code'] },
    ];
  }

  async createTemplate(tenantId: string, dto: CreateTemplateDto) {
    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      ...dto,
      createdAt: new Date(),
    };
  }

  async sendNotification(tenantId: string, dto: SendNotificationDto) {
    this.logger.log(`Sending ${dto.channel} to ${dto.recipient}`);
    // Simulate sending logic
    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      ...dto,
      status: 'SENT',
      sentAt: new Date(),
    };
  }

  async scheduleNotification(tenantId: string, dto: ScheduleNotificationDto) {
    this.logger.log(`Scheduling ${dto.channel} to ${dto.recipient} at ${dto.sendAt}`);
    return {
      id: Math.random().toString(36).substr(2, 9),
      tenantId,
      ...dto,
      status: 'SCHEDULED',
      createdAt: new Date(),
    };
  }

  async getHistory(tenantId: string) {
    return [
      { id: 'log-1', channel: 'EMAIL', recipient: 'john@example.com', status: 'DELIVERED', sentAt: new Date() },
      { id: 'log-2', channel: 'SMS', recipient: '+1234567890', status: 'SENT', sentAt: new Date() },
      { id: 'log-3', channel: 'PUSH', recipient: 'user-123', status: 'FAILED', errorReason: 'Invalid token', sentAt: new Date() },
    ];
  }
}
