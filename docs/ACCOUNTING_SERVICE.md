# Accounting Service

The Accounting Service manages the financial core of a tenant organization, including the Chart of Accounts, General Ledger, Journals, Invoices, Payments, Tax, and Financial Reports (Trial Balance, Income Statement, Balance Sheet, Cash Flow).

## 1. System Architecture
- **Framework**: NestJS
- **Database**: PostgreSQL (Isolated logical schema)
- **ORM**: Prisma
- **Auth**: Stateless JWT validation
- **Communication**: REST for frontend, RabbitMQ for asynchronous events (e.g. `InvoiceCreated`, `PaymentReceived`, `AssetDepreciated`).

## 2. Folder Structure
```text
/services/accounting-service
├── prisma/
│   └── schema.prisma         # DB Schema (Accounts, Journals, Ledgers)
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   └── accounting/
│       ├── accounting.controller.ts
│       ├── accounting.service.ts
│       └── dto/
│           └── accounting.dto.ts
├── Dockerfile
└── package.json
```

## 3. Database Schema
Defined in `prisma/schema.prisma`. Models include:
- **Account**: Chart of Accounts (Assets, Liabilities, Equity, Revenue, Expenses).
- **JournalEntry & JournalLine**: Double-entry bookkeeping core.
- **Invoice & Payment**: Accounts Receivable & Payable.
- **TaxRate**: Configurable tax rates for transactions.
- **BankTransaction**: Bank Reconciliation data.
- **Budget**: Financial planning.
- **FixedAsset**: Asset tracking and depreciation.

## 4. API Endpoints
- `GET /api/v1/accounting/accounts`: List Chart of Accounts.
- `POST /api/v1/accounting/journals`: Create a manual journal entry.
- `GET /api/v1/accounting/reports/trial-balance`: Generate Trial Balance.
- `GET /api/v1/accounting/reports/income-statement`: Generate Income Statement.
- `GET /api/v1/accounting/reports/balance-sheet`: Generate Balance Sheet.
- `GET /api/v1/accounting/reports/cash-flow`: Generate Cash Flow.

## 5. Deployment & CI/CD
- **Docker**: Multi-stage Node.js build.
- **Kubernetes**: Deployment configured via `/k8s/accounting-service.yaml`.
- **CI/CD**: GitHub Actions workflow at `/.github/workflows/accounting-service.yml`.
