# Database Documentation

PostgreSQL migrations live in `backend/supabase/migrations/` (`001_initial_schema.sql` through `015_rls_policies.sql`).

## Highlights

- **15 modular SQL migrations** cleanly separating core setup, RBAC profiles, catalog, inventory, procurement, customers, sales/POS, payments/debts, finance, returns/warranties, serial numbers, reporting views, notifications, audit logs, and RLS policies.
- **Reporting Views** use `WITH (security_invoker = true)` so RLS is always enforced.
- **Role Helper** `private.get_user_role()` runs in a non-exposed `private` schema to prevent RLS recursion and avoid trusting user-editable JWT `user_metadata`.
