# Hargeisa Electronics — Shop Management System

A scalable, modular **Retail & Wholesale Electronics Shop Management System** built for an electronics business in **Hargeisa, Somaliland**.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide React, Framer Motion, Zustand, TanStack Query, React Router, React Hook Form, Zod
- **Backend:** Supabase (PostgreSQL, Auth, Storage, Edge Functions, Row Level Security)
- **Deployment & CI:** Vercel + GitHub Actions

## Monorepo Structure

```text
.
├── frontend/               # React + TypeScript + Vite SPA (3 role-based dashboards + centralized modules)
├── backend/                # Supabase CLI config, Storage bucket scripts, and Deno Edge Functions
├── database/               # PostgreSQL SQL migrations, RLS policies, seeds, and generated DB types
├── docs/                   # Architecture, RBAC, and deployment documentation
├── tests/                  # Unit, integration, and E2E test suites
├── .github/                # GitHub Actions CI workflow and PR/Issue templates
├── vercel.json             # Vercel SPA deployment configuration
├── .env.example            # Root environment template
└── package.json            # Monorepo workspace scripts
```

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure frontend environment variables
cp frontend/.env.example frontend/.env.local
# Edit frontend/.env.local with your VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY

# 3. Start development server
npm run dev

# 4. Verify TypeScript & production build
npm run typecheck
npm run build
```

## Documentation

- [System Architecture](docs/architecture.md)
- [Role-Based Access Control (RBAC)](docs/rbac.md)
- [Deployment Guide (Vercel & Supabase)](docs/deployment.md)
- [Database Guide](database/README.md)
