import { Controller, Get, Param, Post, Body, Req, Headers } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { BillingService } from './billing.service';
import { SubscribeDto, CancelSubscriptionDto } from './dto/billing.dto';

@ApiTags('billing')
@Controller('billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Get('plans')
  @ApiOperation({ summary: 'List available SaaS plans' })
  async getPlans() {
    return this.billingService.getPlans();
  }

  @ApiBearerAuth()
  @Get('subscriptions/:tenantId')
  @ApiOperation({ summary: 'Get current subscription for a tenant' })
  async getSubscription(@Param('tenantId') tenantId: string) {
    return this.billingService.getSubscription(tenantId);
  }

  @ApiBearerAuth()
  @Post('subscriptions/:tenantId')
  @ApiOperation({ summary: 'Subscribe a tenant to a plan' })
  async subscribe(@Param('tenantId') tenantId: string, @Body() dto: SubscribeDto) {
    return this.billingService.subscribe(tenantId, dto);
  }

  @ApiBearerAuth()
  @Post('subscriptions/:tenantId/cancel')
  @ApiOperation({ summary: 'Cancel a tenant subscription' })
  async cancelSubscription(@Param('tenantId') tenantId: string, @Body() dto: CancelSubscriptionDto) {
    return this.billingService.cancelSubscription(tenantId, dto);
  }

  @ApiBearerAuth()
  @Get('invoices/:tenantId')
  @ApiOperation({ summary: 'List invoices for a tenant' })
  async getInvoices(@Param('tenantId') tenantId: string) {
    return this.billingService.getInvoices(tenantId);
  }

  @Post('webhook')
  @ApiOperation({ summary: 'Stripe Webhook Endpoint' })
  async handleWebhook(@Req() req: any, @Headers('stripe-signature') signature: string) {
    // In production, validate signature and process Stripe event
    return { received: true };
  }
}
