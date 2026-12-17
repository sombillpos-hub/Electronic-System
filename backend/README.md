# Backend (Supabase & PostgreSQL)

## Structure

- `supabase/migrations/` — Ordered PostgreSQL schema migrations (`001`–`015`)
- `supabase/functions/` — Deno Edge Functions for atomic business workflows
- `supabase/seed/` — Reference seed scripts (`categories.sql`, `permissions.sql`, `demo-data.sql`)
- `supabase/templates/` — Invoice and thermal receipt templates
- `supabase/config.toml` — Supabase CLI local configuration
- `database/` — Database design documentation, schema notes, and ER relationship docs
