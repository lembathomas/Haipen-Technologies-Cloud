import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString, IsArray, IsObject, IsDateString } from 'class-validator';

export enum ChannelType {
  EMAIL = 'EMAIL',
  SMS = 'SMS',
  WHATSAPP = 'WHATSAPP',
  PUSH = 'PUSH',
  IN_APP = 'IN_APP',
}

export class CreateTemplateDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ enum: ChannelType })
  @IsEnum(ChannelType)
  channel!: ChannelType;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  subject?: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  body!: string;

  @ApiProperty({ type: [String], required: false })
  @IsArray()
  @IsOptional()
  variables?: string[];
}

export class SendNotificationDto {
  @ApiProperty({ enum: ChannelType })
  @IsEnum(ChannelType)
  channel!: ChannelType;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  recipient!: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  templateId?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  subject?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  body?: string;

  @ApiProperty({ required: false })
  @IsObject()
  @IsOptional()
  variables?: Record<string, any>;
}

export class ScheduleNotificationDto extends SendNotificationDto {
  @ApiProperty()
  @IsDateString()
  @IsNotEmpty()
  sendAt!: string;
}
