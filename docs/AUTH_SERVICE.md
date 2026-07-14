# Authentication Service

The Auth Service is a standalone NestJS microservice responsible for tenant management, user authentication, authorization (RBAC), and token lifecycle management.

## 1. System Architecture

- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL (per-service)
- **ORM**: Prisma
- **Authentication**: Stateless JWT (Access + Refresh tokens)
- **API Specs**: Swagger / OpenAPI

## 2. Folder Structure
```text
/services/auth-service
├── prisma
│   └── schema.prisma         # Database schema
├── src
│   ├── main.ts               # Entry point
│   ├── app.module.ts         # Root module
│   ├── auth                  # Auth module
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.module.ts
│   │   ├── dto               # Data Transfer Objects
│   │   ├── guards            # JwtAuthGuard, RolesGuard
│   │   └── strategies        # JwtStrategy, RefreshStrategy
│   └── users                 # Users module (CRUD)
├── test                      # e2e and unit tests
├── Dockerfile                # Production multi-stage build
└── package.json
```

## 3. Database Schema (Prisma)
See `services/auth-service/prisma/schema.prisma` for the exact implementation. The schema includes `Tenant`, `User`, and an enum for `Role` (`SUPER_ADMIN`, `TENANT_ADMIN`, `USER`).

## 4. API Endpoints
- `POST /auth/register`: Create a new tenant and its initial admin user.
- `POST /auth/login`: Authenticate and receive `accessToken` and `refreshToken`.
- `POST /auth/refresh`: Obtain a new access token using a valid refresh token.
- `POST /auth/forgot-password`: Trigger a password reset email.
- `POST /auth/reset-password`: Set a new password using a recovery token.

## 5. Security & Validation
- **Passwords**: Hashed with `bcrypt` before storage.
- **Validation**: Incoming requests are validated using `class-validator` and `class-transformer` in `ValidationPipe`.
- **RBAC**: Handled via custom NestJS Guards evaluating the `role` claim in the JWT.

## 6. Docker & Deployment
A standard multi-stage Node.js Dockerfile is provided. It installs dependencies, generates the Prisma client, compiles the TypeScript application via `@nestjs/cli`, and produces a lightweight production image.
