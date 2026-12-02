# Layer Poultry backend — phases 1–7

Requires Node.js 22, PostgreSQL 15+, and the existing single-tenant `layer_poultry` database. The bundled schema.sql is for a fresh database only; do not rerun it against existing tables. No migrations or destructive operations are run automatically.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
npm install
npx prisma db pull
npx prisma generate
npm run seed
npm run dev
```

Edit `.env` before the Prisma commands: set database password (URL encode special characters), a random JWT secret (at least 32 characters), and a strong OWNER_PASSWORD (12+ characters, maximum 72 bytes). Seed is intentionally first-user-only. Remove OWNER_PASSWORD from .env after bootstrapping. Existing users can log in without seeding. The API listens on port 5000. Health: `/api/v1/health`.

Prisma introspection is intentional: the supplied SQL is the source of truth. Parameterized Prisma raw SQL is used for dashboard aggregates and authentication. Do not run `prisma db push` or migrations against this schema without reviewing/baselining it.

Endpoints: POST auth/login, auth/refresh, auth/logout; GET auth/me, dashboard/overview (farmId, startDate, endDate), health; all under /api/v1. Refresh token is hashed in PostgreSQL, rotated and sent as an HttpOnly cookie. Access tokens expire after 15 minutes and are not immediately revoked on logout. Permissions are loaded from the database on each protected request. Dashboard farm manager scope uses active farm assignments; other restricted roles use active shed assignments. Owner/admin/accountant have organization-wide scope; financial and inventory aggregates additionally require their permissions. Restricted storekeeper/salesperson dashboard data is deliberately conservative until warehouse/sales scope is implemented.

Production: use HTTPS, COOKIE_SECURE=true, a same-site reverse proxy for /api, exact FRONTEND_URL, and a non-superuser database account. Configure proxy trust/rate limiting for the actual hosting setup. Do not expose the database to browsers. Review security and add integration tests before deployment.

Implemented: authentication, protected dashboard, live farm/shed/bird/capacity counts, approved eggs/feed, mortality, low-stock and posted sales/purchases/expenses summaries. Current population uses the existing ledger views (not historical as-of counts). Advanced production ratios, alerts, employee/flock counts, grade charts, profit/loss, and remaining business CRUD/workflows are not implemented. No sample data is fabricated. Dependency installation, compilation and live PostgreSQL integration have not been verified in this environment.
