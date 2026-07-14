import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class SubscribeDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  planId!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  paymentMethodId!: string;
}

export class CancelSubscriptionDto {
  @ApiProperty({ description: 'Cancel immediately or at the end of the billing period' })
  @IsEnum(['IMMEDIATELY', 'AT_PERIOD_END'])
  cancelMode!: 'IMMEDIATELY' | 'AT_PERIOD_END';
}
