# CampusBite — Smart Campus Canteen Pre-Order, Digital Token & Real-Time Queue System

A production-style college canteen pre-ordering, digital token, QR verification, live kitchen queue, and analytics platform built with **React + TypeScript + Tailwind + Framer Motion**, **Node.js + Express + Socket.IO**, **PostgreSQL + Prisma**, and an optional **Python FastAPI** demand forecasting sidecar.

---

## Architecture

```text
smart-canteen/
├── apps/
│   ├── web/         # React + Vite + Tailwind + Framer Motion + TanStack Query + Recharts + PWA
│   ├── server/      # Express + TypeScript + Socket.IO + Prisma + JWT/RBAC + Vitest
│   └── ai-service/  # Optional Python FastAPI demand prediction microservice
├── packages/
│   ├── database/    # Prisma Client singleton
│   ├── shared/      # Order state machine, Socket.IO constants, role helpers
│   └── types/       # Shared TypeScript DTOs
└── prisma/
    ├── schema.prisma
    ├── migrations/
    └── seed.ts      # 50 students, 5 staff, 1 manager, 1 admin, 22 menu items, slots, orders
```

---

## Core Workflows Implemented

- **Student Experience (`/menu`, `/cart`, `/checkout`, `/dashboard`, `/orders/:id/track`)**:
  - Browse menu by category, veg-only, availability, and debounced search
  - Cart + server-recalculated pricing & 5% tax
  - Pickup slot selection with atomic overbooking prevention (`bookedCount < maxCapacity`)
  - Mock Payment (marked as simulation) + Cash at Counter + Razorpay-ready adapter
  - Instant sequential token (`A101`, `A102`...) + signed QR code (never exposes PII)
  - Real-time timeline (`ORDER PLACED → RECEIVED → PREPARING → READY → COLLECTED`) via Socket.IO
  - Dynamic queue position & estimated waiting time (`Orders Ahead × Avg Prep Time`)
- **Public Now Serving Board (`/now-serving`)**:
  - Zero-login kiosk/TV display showing the active `READY` token & counter, updating in real time
- **Staff Operations (`/staff`, `/staff/kitchen`, `/staff/pickup`, `/staff/menu`, `/staff/inventory`, `/staff/waste`)**:
  - One-click Kanban queue progression (`RECEIVED → PREPARING → READY`)
  - Priority-sorted Kitchen Display System (KDS)
  - One-time QR / token verification blocking duplicates, expired tokens, and cancelled orders
  - Live Out-of-Stock toggle + auto-disable when linked inventory hits `0`
  - Food waste logging and Waste % analytics
- **Sales Analytics & AI Forecasting (`/analytics`)**:
  - Interactive Recharts dashboards for Today's Sales, 7-day Revenue, Peak Hours, Popular Items, and Tomorrow's Demand Forecast

---

## Quick Start (Local Development)

### 1. Configure Environment
```bash
cp .env.example .env
```
Ensure PostgreSQL is running (or start PostgreSQL via Docker: `docker compose up -d postgres`).

### 2. Install Dependencies & Setup Database
```bash
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
```

### 3. Start API + Frontend
```bash
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`
- Health Check: `GET http://localhost:5000/health` -> `{"status":"ok"}`
- Now Serving Display: `http://localhost:5173/now-serving`

### 4. Development Demo Accounts (DEV ONLY)
All seeded accounts share the development password `CampusDevPassword!2026` (one-click demo login buttons are available on `/login`):
- **Student**: `student1@campus.edu`
- **Staff**: `staff1@campus.edu`
- **Manager**: `manager@campus.edu`
- **Admin**: `admin@campus.edu`

---

## Available Scripts

```bash
npm run dev         # Start API & Vite frontend concurrently
npm run build       # Type-check & build all packages, server, and web
npm run start       # Run production Express server
npm run lint        # Run TypeScript typechecks across server and web
npm run test        # Run Vitest unit & API integration tests
npm run db:migrate  # Apply Prisma migrations
npm run db:seed     # Seed sample campus canteen dataset
```

---

## Docker Deployment (Full Stack)

```bash
docker compose up --build
```
Services started:
- `web` on `http://localhost:3000`
- `server` on `http://localhost:5000`
- `ai-service` (FastAPI) on `http://localhost:8000`
- `postgres` on `5432`
