# IntelliDine AI — Restaurant Operating System

A hackathon-scoped build of a restaurant operations platform covering **Customer, Waiter, Chef, Manager/Owner, and Super Admin** flows, built on the stack from the brief: Next.js 15 + TypeScript + Tailwind (frontend) and Node.js + Express + TypeScript + Prisma + PostgreSQL (backend), with Gemini-powered AI features.

This is a working core, not the entire 100+ feature wishlist from the original prompt — see **Scope** below for what's real vs. what's a natural next step.

## Quick start (local)

### 1. Database
```bash
docker compose up -d
```
This starts Postgres on `localhost:5432` (user/pass/db: `intellidine`).

### 2. Backend
```bash
cd backend
cp .env.example .env
# DATABASE_URL in .env.example already matches the docker-compose Postgres above
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```
Backend runs on `http://localhost:4000`. Health check: `GET /health`.

To enable real AI responses (AI Waiter + AI Business Advisor), set `GEMINI_API_KEY` in `backend/.env` (get one from Google AI Studio). Without a key, both features fall back to transparent rule-based logic — the app still works end-to-end.

### 3. Frontend
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```
Frontend runs on `http://localhost:3000`.

### 4. Log in
Visit `http://localhost:3000/login`. Demo accounts (password `password123` for all):

| Role | Email |
|---|---|
| Owner | owner@spiceroute.demo |
| Manager | manager@spiceroute.demo |
| Waiter | waiter@spiceroute.demo |
| Chef | chef@spiceroute.demo |
| Cashier | cashier@spiceroute.demo |
| Super Admin | admin@intellidine.demo |

Or go straight to the customer menu (no login required): `http://localhost:3000/menu/spice-route`.

## What's actually implemented

**Backend (Express + Prisma + Postgres)**
- Auth: signup/login with JWT + bcrypt, Google OAuth stub (wire up `google-auth-library` to verify ID tokens server-side before production use), role-based route guards
- Menu: public QR menu endpoint + manager CRUD, category management, availability toggling
- Orders: customer placement with live GST/discount/coupon calculation, full status lifecycle (PLACED → ACCEPTED → PREPARING → READY → SERVED → BILLED), per-dish chef status updates, Socket.IO realtime broadcast on every change
- Tables: CRUD, QR-token resolution, live status
- Reservations + a simple queue/wait-time estimate
- Kitchen queue with an explainable AI-priority score (wait time vs. prep time), ingredient low-stock alerts
- Inventory: stock adjustment with audit log, a transparent linear-projection "days until stockout" + tomorrow/week/month usage forecast
- Analytics: revenue, top dishes, peak hours, 14-day revenue trend
- **AI Waiter**: free-text query ("I'm diabetic", "under ₹300", "less spicy") → Gemini-powered recommendation, with a rule-based fallback if no API key is set
- **AI Business Advisor**: daily report generated from real stats (revenue, top dishes, peak hour, low stock), Gemini-powered with rule-based fallback
- Staff management + waiter performance metrics
- Billing/cashier: generate bill, refund, invoice lookup
- Super Admin: cross-restaurant platform analytics
- Security: Helmet, rate limiting, Zod validation everywhere, centralized error handling, cookie + bearer token auth

**Frontend (Next.js 15 + Tailwind)**
- Distinctive visual identity (not a generic admin template): warm-ink/saffron palette, Fraunces/Inter/JetBrains Mono type system, glassmorphism cards, a live-scrolling "kitchen ticket rail" as the signature motif on the landing page, dark/light mode
- Landing page, login/signup (React Hook Form)
- Customer QR menu: browse by category, AI waiter chat, cart, place order, live status tracking (polls every 5s)
- Waiter dashboard: active orders, accept/serve actions
- Chef kitchen board: AI-prioritized ticket queue, low-stock banner, advance-status buttons
- Manager/Owner dashboard: revenue/orders/tables stats, AI Business Advisor report, top dishes, inventory forecast
- Super Admin dashboard: platform-wide restaurant/user/order/revenue totals
- Zustand for auth session, Tanstack Query for all data fetching/polling

## Scope notes — what's stubbed or simplified for the hackathon clock

- **Google OAuth** is a working upsert-by-email stub; swap in real ID-token verification (`google-auth-library`) before using it with untrusted input.
- **Table resolution on the customer menu** uses a visible dropdown instead of a scanned QR redirect — the backend already has the real QR-token endpoint (`GET /tables/qr/:qrToken`); wiring the physical QR flow is a ~30 min follow-up once you have real printed codes.
- **Payments** are simulated (no Stripe/Razorpay integration) — `generateBill` marks an order paid directly. Swap in a real gateway before charging anyone.
- **Cloudinary image upload** isn't wired up; menu items take an `imageUrl` string field so it's a drop-in addition.
- **PWA, i18n, CSV/PDF export, push notifications** from the original wishlist aren't built — none of them affect whether the core operational loop (order → kitchen → serve → bill) works, so they were cut to fit the time budget.
- Coupons/reviews/loyalty points exist in the schema but don't have dedicated UI yet — the API endpoints are the natural next step.

## Deploying

- **Frontend → Vercel**: point it at this repo's `frontend/` directory, set `NEXT_PUBLIC_API_URL` to your deployed backend.
- **Backend → Railway** (or Render/Fly): set the env vars from `backend/.env.example`, run `npx prisma migrate deploy` on first boot.
- **Database → Supabase Postgres**: swap `DATABASE_URL` for your Supabase connection string; everything else is unchanged since it's already plain Postgres via Prisma.

## Judging-rubric angle (from the original pitch doc)

- **Bronze** — modern, distinctive UI across customer and staff views (done)
- **Silver** — auth, digitized menu/order/reservation workflow, realtime notifications via Socket.IO (done)
- **Gold** — manager dashboard with live analytics (done)
- **Platinum** — AI recommendations (AI Waiter), inventory prediction, and an AI business advisor generating actionable daily insight (done, with graceful fallback if Gemini isn't configured)
