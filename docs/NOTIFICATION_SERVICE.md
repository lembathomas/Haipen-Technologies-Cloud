# Notification Service

The Notification Service acts as a centralized communication hub for sending out alerts, messages, and transactional communications across multiple channels: Email, SMS, WhatsApp, Push Notifications, and In-App Notifications.

## 1. System Architecture
- **Framework**: NestJS
- **Database**: PostgreSQL (Isolated logical schema)
- **ORM**: Prisma
- **Auth**: Stateless JWT validation
- **Communication**: REST for management and internal API. RabbitMQ for asynchronous event consumption (`SendEmail`, `SendSms`, etc.) from other services (e.g., ERP, CRM).

## 2. Folder Structure
```text
/services/notification-service
├── prisma/
│   └── schema.prisma         # DB Schema (Templates, History, Schedules)
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   └── notification/
│       ├── notification.controller.ts
│       ├── notification.service.ts
│       └── dto/
│           └── notification.dto.ts
├── Dockerfile
└── package.json
```

## 3. Database Schema
Defined in `prisma/schema.prisma`. Models include:
- **NotificationTemplate**: Reusable content templates (Email, SMS, Push, WhatsApp, In-App) with placeholder variables.
- **NotificationLog**: Historical log of all dispatched notifications, including delivery status.
- **ScheduledNotification**: Queue for delayed or recurring messages.
- **NotificationSetting**: Tenant-level configuration (e.g., Twilio credentials, SendGrid keys, WhatsApp Business API).

## 4. API Endpoints
- `GET /api/v1/notifications/templates`: List notification templates.
- `POST /api/v1/notifications/templates`: Create a new template.
- `POST /api/v1/notifications/send`: Trigger an immediate notification.
- `POST /api/v1/notifications/schedule`: Schedule a notification.
- `GET /api/v1/notifications/history`: View past notification logs.

## 5. Deployment & CI/CD
- **Docker**: Multi-stage Node.js build.
- **Kubernetes**: Deployment configured via `/k8s/notification-service.yaml`.
- **CI/CD**: GitHub Actions workflow at `/.github/workflows/notification-service.yml`.
