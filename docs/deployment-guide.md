# Deployment Guide

## Supabase
1. Create a Supabase project and link it with the Supabase CLI (`--workdir backend`).
2. Apply migrations `001` through `015` from `backend/supabase/migrations/`.
3. Run reference seeds from `backend/supabase/seed/categories.sql` and `permissions.sql`.
4. Deploy Edge Functions from `backend/supabase/functions/`.

## Vercel (Frontend & Website)
1. Import the GitHub repository into Vercel.
2. Root `vercel.json` builds `frontend/` and outputs `frontend/dist`.
3. `website/vercel.json` deploys the public storefront `website/dist` as a separate Vercel project.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in Vercel Environment Variables.

## Docker (Production & Development)

### Production (Hardened Non-Root Nginx)
```bash
# Build and start ERP (http://localhost:3000) + Storefront (http://localhost:3001)
docker compose up -d --build
```

### Local Development (Hot-Reload)
```bash
# Start ERP (http://localhost:5173) + Storefront (http://localhost:5174)
docker compose -f docker-compose.dev.yml up
```
