# Billing & Subscription Service

The Billing & Subscription Service handles tenant plans, payments, invoicing, and subscription lifecycle management. It is designed to integrate with external payment gateways like Stripe.

## 1. System Architecture
- **Framework**: NestJS
- **Database**: PostgreSQL (Isolated logical schema)
- **ORM**: Prisma
- **Auth**: Stateless JWT validation
- **Third-Party Integration**: Stripe API for payment processing
- **Communication**: REST for frontend, Webhooks for Stripe events, RabbitMQ for internal events (e.g., `SubscriptionCanceled`, `PaymentFailed`).

## 2. Folder Structure
```text
/services/billing-service
├── prisma/
│   └── schema.prisma         # DB Schema (Plan, Subscription, Invoice)
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   └── billing/
│       ├── billing.controller.ts
│       ├── billing.service.ts
│       └── dto/
│           └── billing.dto.ts
├── Dockerfile
└── package.json
```

## 3. Database Schema
Defined in `prisma/schema.prisma`. Models include:
- **Plan**: Represents a SaaS tier (e.g., Starter, Pro, Enterprise).
- **Subscription**: Links a Tenant to a Plan, tracking billing cycles and status.
- **Invoice**: Records of payments made or due.
- **PaymentMethod**: Saved cards or payment options for a tenant.

## 4. API Endpoints
- `GET /api/v1/billing/plans`: List available plans.
- `GET /api/v1/billing/subscriptions/:tenantId`: Get tenant's current subscription.
- `POST /api/v1/billing/subscriptions/:tenantId`: Create or upgrade a subscription.
- `GET /api/v1/billing/invoices/:tenantId`: List tenant's past invoices.
- `POST /api/v1/billing/webhook`: Endpoint for Stripe to send asynchronous events.

## 5. Deployment & CI/CD
- **Docker**: Multi-stage build for production.
- **Kubernetes**: Deployment, Service, and HPA defined in `/k8s/billing-service.yaml`.
- **CI/CD**: GitHub Actions workflow defined in `/.github/workflows/billing-service.yml`.
