# HR & Payroll Service

The HR & Payroll Service manages employee records, leave requests, attendance, and payroll processing for each tenant organization.

## 1. System Architecture
- **Framework**: NestJS
- **Database**: PostgreSQL (Isolated logical schema)
- **ORM**: Prisma
- **Auth**: Stateless JWT validation
- **Communication**: REST for frontend. RabbitMQ for asynchronous events like `EmployeeOnboarded`, `LeaveApproved`, `PayrollProcessed`.

## 2. Folder Structure
```text
/services/hr-service
├── prisma/
│   └── schema.prisma         # DB Schema (Employee, Leave, Payroll)
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   └── hr/
│       ├── hr.controller.ts
│       ├── hr.service.ts
│       └── dto/
│           └── hr.dto.ts
├── Dockerfile
└── package.json
```

## 3. Database Schema
Defined in `prisma/schema.prisma`. Models include:
- **Employee**: Core details of an employee within a tenant.
- **Department**: Organizational units.
- **LeaveRequest**: Time-off tracking.
- **Payroll**: Salary, deductions, and pay slips.

## 4. API Endpoints
- `GET /api/v1/hr/employees`: List employees in a tenant.
- `POST /api/v1/hr/employees`: Onboard a new employee.
- `GET /api/v1/hr/leaves`: List leave requests.
- `POST /api/v1/hr/leaves`: Submit a leave request.
- `POST /api/v1/hr/payroll/run`: Run payroll for a given period.

## 5. Deployment & CI/CD
- **Docker**: Multi-stage Node.js build.
- **Kubernetes**: Deployment configured via `/k8s/hr-service.yaml`.
- **CI/CD**: GitHub Actions workflow at `/.github/workflows/hr-service.yml`.
