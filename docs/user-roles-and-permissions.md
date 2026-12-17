# User Roles & Permissions

Access control is enforced in PostgreSQL (`backend/supabase/migrations/015_rls_policies.sql`) and mirrored in frontend route guards (`frontend/src/components/navigation/RoleGuard.tsx`).

| Role | Primary Dashboard | Permissions |
| :--- | :--- | :--- |
| **Manager** | `/manager` | Full business, inventory, finance, employee, settings, and audit log control |
| **Cashier** | `/cashier` | POS checkout, sales settlement, payments, invoices/receipts, returns initiation, permitted customers |
| **Sales Person** | `/sales` | Product catalog browsing, customer management, quotations, wholesale orders, personal sales tracking |
