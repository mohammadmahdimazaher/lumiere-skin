# Architecture

The project contains an independently deployable Next.js frontend and Django REST backend.

- Frontend source: `frontend/src`
- Django apps: `backend/catalog`, `backend/accounts`, `backend/orders`
- API root: `/api/v1/`
- Public catalog: `GET /api/v1/products/`
- Registration: `POST /api/v1/auth/register/`
- Login: `POST /api/v1/auth/login/`
- Current profile: `GET/PATCH /api/v1/auth/me/`
- Logout: `POST /api/v1/auth/logout/`
- Customer orders: `GET/POST /api/v1/orders/`
- Django admin: `/admin/`
- Local database defaults to SQLite; set `DATABASE_URL` for PostgreSQL.

Product and order data are stored in Django. The cart is persisted in browser local storage. The frontend fetches the catalog from the API; the `seed_demo_products` management command creates illustrative catalog entries for local development.

## Order lifecycle

Orders belong to authenticated users and contain immutable product-name and price snapshots. Order creation runs in a database transaction, locks product rows, checks stock again, and decrements inventory. Customers can only list and retrieve their own orders. Admins can manage order and payment statuses through Django admin.

## Payment safety

No live payment gateway is connected. Checkout creates orders with `payment_status=pending`. Do not mark an order paid based on a client request. A future payment integration must use provider-side signed callbacks/webhooks, idempotency, and server-side verification before changing payment status.
