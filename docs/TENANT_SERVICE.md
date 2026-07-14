# Tenant Management Service

The Tenant Management Service handles the lifecycle, configuration, and membership of tenants (organizations/workspaces) within the Haipen Cloud platform.

## 1. System Architecture
- **Framework**: NestJS
- **Database**: PostgreSQL (Isolated logical schema or DB per service)
- **ORM**: Prisma
- **Auth**: Stateless JWT validation via API Gateway or shared Auth middleware
- **Communication**: REST for synchronous UI requests; RabbitMQ for async events (e.g., `TenantCreated`, `TenantSuspended`).

## 2. Folder Structure
```text
/services/tenant-service
├── prisma/
│   └── schema.prisma         # DB Schema (Tenant, Settings, Members)
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   └── tenant/
│       ├── tenant.controller.ts
│       ├── tenant.service.ts
│       └── dto/
│           └── tenant.dto.ts
├── Dockerfile
└── package.json
```

## 3. Database Schema
Defined in `prisma/schema.prisma`. Models include:
- **Tenant**: Core organization record.
- **TenantSettings**: Branding, domains, preferences.
- **TenantMember**: User-to-Tenant mapping and Role within the tenant.

## 4. API Endpoints
- `GET /api/v1/tenants`: List tenants (Super Admin).
- `GET /api/v1/tenants/:id`: Get tenant details.
- `PATCH /api/v1/tenants/:id/settings`: Update tenant branding/domains.
- `GET /api/v1/tenants/:id/members`: List members.
- `POST /api/v1/tenants/:id/members`: Invite a new member.
- `DELETE /api/v1/tenants/:id/members/:userId`: Remove a member.

## 5. Deployment & CI/CD
- **Docker**: Multi-stage build for production.
- **Kubernetes**: Deployment, Service, and HPA defined in `/k8s/tenant-service.yaml`.
- **CI/CD**: GitHub Actions workflow defined in `/.github/workflows/tenant-service.yml`.
