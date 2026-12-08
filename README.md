# Restoflow Client — Restaurant Management Frontend

Frontend for **Restoflow**, a practice-grade multi-tenant restaurant management SaaS.
Backend lives in the companion repo: **restoflow-server** (Express + Prisma + MongoDB).

Design: dark green (`#0B3D2E`) sidebar + warm orange (`#F97316`) accents, cream/white
background — stat cards (Today's Sales, Orders, Tables Occupied, Avg. Order Value),
Sales Overview, Top Selling Food Items, Live Order List, Table Status grid.

## Apps

```
apps/
  restaurant-web/   Next.js App Router + Tailwind — shared dashboard per tenant (port 3000)
  super-admin/      Next.js App Router + Tailwind — tenant provisioning (port 3001)
```

- **restaurant-web**: dashboard, Counter POS (split Cash/bKash/Nagad/Card payments,
  printable receipts), menu, tables & bookings, staff, branches, finance reports.
  Each deployment reads `NEXT_PUBLIC_TENANT_ID` (+ `NEXT_PUBLIC_APP_DOMAIN`, e.g.
  `kacchibhai.restoflow.app`) and loads tenant branding (logo, name, HQ address,
  slogan) on boot. A second restaurant = deploy again with a different tenant ID.
- **super-admin**: create/list restaurant tenants and each tenant's first `ADMIN` login.

Roles: `SUPER_ADMIN`, `ADMIN`, `COUNTER` (own branch only), `GENERAL` (roster only,
cannot log in). Non-goals: no KDS, no online payment gateway, no inventory, no
customer delivery app, no SMS/WhatsApp. bKash/Nagad/Card are manually-recorded
counter payment methods only.

## Run locally

Start the backend first (see restoflow-server), then:

```bash
# Restaurant web
cd apps/restaurant-web
cp .env.example .env.local   # set NEXT_PUBLIC_TENANT_ID=<id printed by server seed>
npm install
npm run dev                  # http://localhost:3000

# Super Admin (separate terminal)
cd apps/super-admin
cp .env.example .env.local
npm install
npm run dev                  # http://localhost:3001
```

## Environment variables

- `apps/restaurant-web/.env.local` — `NEXT_PUBLIC_API_URL` (default
  `http://localhost:5000`), `NEXT_PUBLIC_TENANT_ID`, `NEXT_PUBLIC_APP_DOMAIN`,
  `EDGE_STORE_ACCESS_KEY` / `EDGE_STORE_SECRET_KEY` (optional)
- `apps/super-admin/.env.local` — `NEXT_PUBLIC_API_URL`, EdgeStore keys (optional)

EdgeStore route handlers live at `app/api/edgestore/[...edgestore]/route.ts` in both
apps (buckets `tenantLogos`, `staffAvatars`); the client sends only the uploaded URL
to the API. Without EdgeStore keys the handler returns `501` and the UI accepts a
pasted logo/avatar URL instead. Only `.env.example` files are committed — no secrets.

## Demo accounts (seed only — change before real use)

| Role | Email | Password |
|---|---|---|
| SUPER_ADMIN | `super@restoflow.app` | `Super123!` |
| ADMIN | `admin@demo.com` | `Admin123!` |
| COUNTER | `counter@demo.com` | `Counter123!` |

## Verification status

Code syntax/JSON checks passed in the build environment; a full live run
(`npm install`, Next.js builds) was not executed there due to network failures.
Run the commands above locally to verify end-to-end.
