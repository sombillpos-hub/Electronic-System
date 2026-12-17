# Security Architecture

## Defense-in-Depth Layers

1. **Authentication & Authorization (Supabase Auth + PostgreSQL RLS)**
   - Every table in `public` has Row Level Security enabled (`backend/supabase/migrations/015_rls_policies.sql`).
   - Role checks use `private.get_user_role()` inside a non-exposed `private` schema — never user-editable `user_metadata` JWT claims.
   - All `UPDATE` policies enforce both `USING` and `WITH CHECK`.
   - Reporting views use `WITH (security_invoker = true)`.

2. **Edge Function Security (`backend/supabase/functions/_shared/`)**
   - `auth.ts` verifies caller JWT via `supabase.auth.getUser()` and checks active staff role from `public.profiles`.
   - `validation.ts` enforces JSON payload size limits and strict `no-store` / `nosniff` response headers.
   - `SUPABASE_SERVICE_ROLE_KEY` is restricted exclusively to server-side Edge Functions and GitHub Secrets.

3. **Frontend & Storefront Hardening**
   - `DOMPurify` (`frontend/src/lib/security.ts`) sanitizes any dynamic HTML before rendering.
   - `Zod` validates every form and API input strictly.
   - `libphonenumber-js` validates customer/staff phone numbers (`+252` default).
   - `ErrorBoundary` prevents sensitive stack traces from leaking in production UI.

4. **Deployment & Supply Chain**
   - `vercel.json` and `website/vercel.json` enforce HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
   - `.github/dependabot.yml` monitors weekly dependency vulnerabilities.
   - `@supabase/supabase-js` is version-pinned and `package-lock.json` is committed.
