# LUMIÈRE SKIN

A premium Persian-first skincare e-commerce portfolio project.

> LUMIÈRE SKIN is a fictional demonstration brand. Product information, prices, imagery, and customer data are illustrative and must not be treated as real skincare advice or commercial offers.

## Stack
- Frontend: Next.js App Router, React, TypeScript, Persian RTL
- Backend: Django and Django REST Framework
- Database: PostgreSQL in production; SQLite for local development
- API: REST under `/api/v1/`

## Implemented
- Responsive Persian RTL storefront with API-backed catalog, product detail, search, category filtering, and price sorting
- Persian SEO metadata, canonical URL, social previews, dynamic sitemap, and crawler rules
- Non-medical skin discovery questionnaire with illustrative product recommendations
- Demo catalog seeding command and Django product administration
- Customer registration, login, profile editing, and logout
- Session-scoped browser authentication token handling
- Persistent browser cart, quantity controls, stock validation, shipping calculation, and checkout form
- Authenticated order creation, order history, cancellation with stock restoration, stock decrement, and Django order administration
- Orders are always created as unpaid/pending; no live payment gateway is connected
- GitHub Actions checks for backend and frontend

## Local setup
See [docs/LOCAL_DEVELOPMENT.md](docs/LOCAL_DEVELOPMENT.md).

## Security
Never commit real credentials, `.env` files, payment secrets, or real customer data. Use `.env.example` for placeholders. Configure a strong `DJANGO_SECRET_KEY`, production hosts, HTTPS, and PostgreSQL before deployment.

## Project status
Core demo shopping flow and SEO foundations are implemented. Product variants, password reset, end-to-end browser tests, full accessibility/performance review, real payment integration, and production deployment remain planned.
