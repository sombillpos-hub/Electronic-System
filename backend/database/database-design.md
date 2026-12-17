# Database Design — Hargeisa Electronics

## Core Entities

- **Organization & RBAC:** `branches`, `profiles`, `system_settings`, `audit_logs`
- **Catalog:** `categories`, `subcategories`, `brands`, `products`, `product_images`
- **Inventory & Tracking:** `inventory_levels`, `stock_adjustments`, `stock_transfers`, `stock_transfer_items`, `product_serial_numbers`
- **Procurement:** `suppliers`, `purchases`, `purchase_items`
- **Retail & Wholesale Sales:** `customers`, `quotations`, `quotation_items`, `sales`, `sale_items`, `invoices`
- **Payments, Finance & After-Sales:** `payments`, `debts_credits`, `expenses`, `finance_ledger`, `returns_refunds`, `warranties`, `notifications`

All tables live in `public` with Row Level Security enabled (`015_rls_policies.sql`) and role lookup isolated in `private.get_user_role()`.
