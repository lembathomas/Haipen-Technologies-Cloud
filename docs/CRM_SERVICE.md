# CRM Service

The CRM (Customer Relationship Management) Service handles lead tracking, contacts, companies, sales pipelines (deals/opportunities), tasks, meetings, and email integration for each tenant organization.

## 1. System Architecture
- **Framework**: NestJS
- **Database**: PostgreSQL (Isolated logical schema)
- **ORM**: Prisma
- **Auth**: Stateless JWT validation
- **Communication**: REST for frontend. RabbitMQ for events like `DealWon`, `MeetingScheduled`, `LeadConverted`.

## 2. Folder Structure
```text
/services/crm-service
├── prisma/
│   └── schema.prisma         # DB Schema (Leads, Contacts, Deals, Tasks)
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   └── crm/
│       ├── crm.controller.ts
│       ├── crm.service.ts
│       └── dto/
│           └── crm.dto.ts
├── Dockerfile
└── package.json
```

## 3. Database Schema
Defined in `prisma/schema.prisma`. Models include:
- **Lead**: Potential customers.
- **Contact & Company**: Core CRM entities.
- **Deal / Opportunity**: Sales pipeline tracking.
- **Task & Meeting**: Activity management.
- **EmailLog**: Email integration tracking.

## 4. API Endpoints
- `GET /api/v1/crm/contacts`: List all contacts and companies.
- `GET /api/v1/crm/deals`: List sales pipeline deals.
- `POST /api/v1/crm/deals`: Create a new deal.
- `GET /api/v1/crm/tasks`: List user tasks and meetings.

## 5. Deployment & CI/CD
- **Docker**: Multi-stage Node.js build.
- **Kubernetes**: Deployment configured via `/k8s/crm-service.yaml`.
- **CI/CD**: GitHub Actions workflow at `/.github/workflows/crm-service.yml`.
