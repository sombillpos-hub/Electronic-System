# API & Edge Functions Documentation

## Data Access

- Standard CRUD operations use the typed Supabase client (`frontend/src/services/supabase/client.ts`) governed by PostgreSQL RLS.
- Complex multi-table atomic workflows live in `backend/supabase/functions/`:
  - `create-sale`
  - `process-payment`
  - `process-purchase`
  - `update-inventory`
  - `calculate-profit`
  - `generate-invoice`
  - `process-return`
  - `warranty-check`
  - `send-notification`
