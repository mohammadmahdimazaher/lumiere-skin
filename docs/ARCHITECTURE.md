# Architecture

The project contains an independently deployable Next.js frontend and Django REST backend.

- Frontend source: frontend/src
- API source: backend/catalog
- API root: /api/v1/
- Public catalog: /api/v1/products/
- Django admin: /admin/
- Local database defaults to SQLite; set DATABASE_URL for PostgreSQL.

The first storefront iteration uses illustrative local product data. API-backed catalog integration, cart, checkout, customer accounts, and order processing remain planned work.

## Payment safety
No live payment gateway is connected. Orders must remain pending/unpaid until a real provider is configured, credentials are stored outside source control, and signed callbacks are verified server-side.
