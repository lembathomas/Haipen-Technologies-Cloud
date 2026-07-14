# ERP Service

The ERP (Enterprise Resource Planning) Service handles core operational components such as Inventory, Procurement, Warehouses, Suppliers, Manufacturing, Assets, Projects, Branches, Purchase/Sales Orders, Goods Received, Stock Transfers, and associated Reports for each tenant organization.

## 1. System Architecture
- **Framework**: NestJS
- **Database**: PostgreSQL (Isolated logical schema)
- **ORM**: Prisma
- **Auth**: Stateless JWT validation
- **Communication**: REST for frontend. RabbitMQ for asynchronous events like `StockDepleted`, `PurchaseOrderApproved`, `SalesOrderFulfilled`.

## 2. Folder Structure
```text
/services/erp-service
├── prisma/
│   └── schema.prisma         # DB Schema (Inventory, Orders, Warehouses)
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   └── erp/
│       ├── erp.controller.ts
│       ├── erp.service.ts
│       └── dto/
│           └── erp.dto.ts
├── Dockerfile
└── package.json
```

## 3. Database Schema
Defined in `prisma/schema.prisma`. Models include:
- **Product/Item**: Inventory catalog items.
- **Warehouse & Branch**: Locations for stock.
- **Supplier & Customer**: Business partners.
- **PurchaseOrder & SalesOrder**: Core transaction records.
- **GoodsReceiptNote & StockTransfer**: Inventory movements.
- **ManufacturingOrder**: Production processes.
- **Asset**: Operational machinery/equipment.
- **Project**: Cost/revenue centers for specific initiatives.

## 4. API Endpoints
- `GET /api/v1/erp/inventory`: List inventory items.
- `GET /api/v1/erp/purchase-orders`: List purchase orders.
- `GET /api/v1/erp/sales-orders`: List sales orders.
- `POST /api/v1/erp/purchase-orders`: Create a purchase order.
- `GET /api/v1/erp/reports/inventory-valuation`: Generate inventory valuation report.

## 5. Deployment & CI/CD
- **Docker**: Multi-stage Node.js build.
- **Kubernetes**: Deployment configured via `/k8s/erp-service.yaml`.
- **CI/CD**: GitHub Actions workflow at `/.github/workflows/erp-service.yml`.
