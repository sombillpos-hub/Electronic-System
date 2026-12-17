# System Requirements

## Functional Requirements

- Multi-category product catalog with SKU, barcode, brand, model, purchase/retail/wholesale pricing, stock levels, serial/IMEI flags, and warranty durations.
- Retail POS checkout and Wholesale B2B order & quotation workflows.
- Multi-method payment recording (Cash, ZAAD, eDahab, Bank Transfer, Credit) with partial payment and debt aging tracking.
- Procurement (Suppliers & Purchases), Expenses, Finance ledger, Returns & Refunds, Warranty claims, Reports, Notifications, and Audit Logs.

## Non-Functional Requirements

- Strict Role-Based Access Control enforced via Supabase Auth and PostgreSQL Row Level Security.
- Modular, strongly typed React + TypeScript frontend deployed to Vercel.
- Zero secrets or `service_role` keys in client bundles.
