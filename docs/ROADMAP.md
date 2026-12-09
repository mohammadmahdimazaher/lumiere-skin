# Implementation roadmap

- [x] Repository foundation and basic Django/Next.js setup
- [x] Django product API, basic inventory fields, and admin
- [x] Persian RTL storefront with API-backed catalog, product detail, search, category filter, and price sorting
- [x] Customer registration, login, profile, and logout
- [x] Browser cart, shipping calculation, checkout, order lifecycle, customer cancellation with stock restoration, and order history
- [ ] Product variants, richer catalog filtering, and inventory audit trail
- [x] Basic skin-type discovery questionnaire and non-medical product recommendations
- [ ] Password reset and stronger production session strategy
- [x] Expand backend regression tests for profile updates, duplicate registration, shipping threshold, and inventory-safe cancellation
- [ ] Add end-to-end browser tests and complete a broader accessibility/security review
- [x] SEO foundations: Persian metadata, canonical URL, social previews, dynamic sitemap, and robots rules
- [ ] Accessibility, image optimization, and performance review
- [ ] Production deployment, backups, monitoring, and operational documentation
- [ ] Integrate a real payment provider only after provider selection and secure credentials are available

## Boundaries
- Fictional portfolio/demo brand; sample data is illustrative.
- Checkout remains unpaid/pending until a real payment provider is configured and verified.
- Never commit secrets or real customer data.
