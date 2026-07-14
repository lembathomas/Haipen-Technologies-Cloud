import { Injectable, NotFoundException } from '@nestjs/common';
import { SubscribeDto, CancelSubscriptionDto } from './dto/billing.dto';

@Injectable()
export class BillingService {
  // constructor(private prisma: PrismaService, private stripe: StripeService) {}

  async getPlans() {
    return [
      { id: 'plan-1', name: 'Starter', price: 0, interval: 'MONTHLY', features: ['Up to 5 users', 'Basic Support'] },
      { id: 'plan-2', name: 'Pro', price: 49.99, interval: 'MONTHLY', features: ['Up to 50 users', 'Priority Support'] },
      { id: 'plan-3', name: 'Enterprise', price: 299.99, interval: 'MONTHLY', features: ['Unlimited users', '24/7 SLA'] },
    ];
  }

  async getSubscription(tenantId: string) {
    // Mock implementation
    return {
      id: 'sub-1',
      tenantId,
      planId: 'plan-2',
      status: 'ACTIVE',
      currentPeriodEnd: new Date(new Date().setMonth(new Date().getMonth() + 1)),
      cancelAtPeriodEnd: false,
    };
  }

  async subscribe(tenantId: string, dto: SubscribeDto) {
    // Call Stripe to create subscription, then save to DB
    return {
      message: 'Subscription successful',
      subscriptionId: Math.random().toString(36).substr(2, 9),
      status: 'ACTIVE',
    };
  }

  async cancelSubscription(tenantId: string, dto: CancelSubscriptionDto) {
    return {
      message: `Subscription will be canceled ${dto.cancelMode === 'IMMEDIATELY' ? 'now' : 'at the end of the billing period'}`,
    };
  }

  async getInvoices(tenantId: string) {
    return [
      { id: 'inv-1', amount: 49.99, currency: 'USD', status: 'PAID', invoiceDate: new Date(), pdfUrl: 'https://example.com/invoice.pdf' },
    ];
  }
}
