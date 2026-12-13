# Workora — Job & Freelancing Marketplace Portal

A complete, production-ready Job & Freelancing Marketplace Portal built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Express.js**, **Sequelize ORM**, and **PostgreSQL (Supabase)**.

## Architecture

- **`/frontend`**: Next.js 16 App Router, React, TypeScript, Tailwind CSS, Framer Motion, Lucide React, React Hook Form + Zod.
- **`/backend`**: Node.js, Express.js, Sequelize ORM, PostgreSQL, JWT authentication, Role-Based Access Control (`USER`, `ADMIN`, `SUPER_ADMIN`), Razorpay payment gateway, Nodemailer, Multer file uploads, Helmet & Rate Limiting.

## Key Features

1. **Public Website**:
   - Modern landing page with hero search, category/type filters, live stats, latest jobs, popular freelance projects, How It Works, credit packages, testimonials, FAQ, and newsletter footer.
   - SEO-ready with dynamic metadata, `sitemap.xml`, and `robots.txt`.
   - Strict backend & frontend protection of restricted client contact details until unlocked.
2. **User Dashboard (`/dashboard`)**:
   - Wallet balance, credit packages with Razorpay checkout, payment receipts, and full credit transaction ledger.
   - Atomic, race-condition-safe opportunity unlocking (never charges twice for the same opportunity).
   - My Unlocked Opportunities, Saved Opportunities, Profile & Resume Upload, Notifications, and Support Tickets.
3. **Admin Dashboard (`/admin`)**:
   - Real-time KPIs (users, opportunities, revenue, credits sold/consumed, top unlocked listings).
   - Full Opportunity CRUD (public + private contact fields + unlock cost + featured/published status).
   - User management (suspend/activate, manual credit adjustment with audit log).
   - Credit package pricing CRUD, Razorpay payment & transaction monitoring, categories, skills, and support ticket resolution.

## Setup Instructions

### 1. Backend Setup
```bash
cd backend
cp .env.example .env   # Configure DATABASE_URL, JWT_SECRET, RAZORPAY_*, SMTP_*
npm install
npm run migrate        # Runs Sequelize migrations
npm run seed           # Seeds roles, demo accounts, categories, skills, packages, and opportunities
npm run dev            # Starts Express API on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev            # Starts Next.js on http://localhost:3000
```

## Demo Credentials
- **User (150 starter credits)**: `rohit@workora.in` / `User@123`
- **Super Admin**: `admin@workora.in` / `Admin@123`

## Core API Endpoints
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/public/homepage`, `GET /api/public/taxonomy`
- `GET /api/opportunities`, `GET /api/opportunities/:id`, `POST /api/opportunities/:id/unlock`, `POST /api/opportunities/:id/save`
- `GET /api/wallet`, `GET /api/wallet/packages`, `POST /api/wallet/create-order`, `POST /api/wallet/verify-payment`
- `GET /api/admin/dashboard`, `CRUD /api/admin/opportunities`, `GET /api/admin/users`, `POST /api/admin/credit-adjustments`, `CRUD /api/admin/packages`
