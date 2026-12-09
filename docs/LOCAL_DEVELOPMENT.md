# Local development

## Backend

From the repository root:

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo_products
python manage.py createsuperuser
python manage.py runserver
```

The API is available at http://127.0.0.1:8000/api/v1/ and the admin at http://127.0.0.1:8000/admin/.

## Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000. The root `.env.example` documents the frontend API URL, public site URL, and backend environment variables. Set `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1` and `NEXT_PUBLIC_SITE_URL=http://localhost:3000` for local use. Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS domain before production deployment.

## Main routes

- Storefront: `/`
- Register: `/register`
- Login: `/login`
- Customer account and order history: `/account`
- Cart: `/cart`
- Checkout: `/checkout`

## Demo checkout

A customer must register or log in before placing an order. Checkout validates product availability and reserves stock when the order is created. Shipping is 85,000 toman below 2,000,000 toman and free at or above that threshold. Payment remains pending because no payment provider is configured.

Never commit real environment files, credentials, or customer data.
