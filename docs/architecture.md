# System Architecture

## Overview

This repository follows a clean monorepo layout separating presentation (`frontend/`), serverless backend (`backend/`), PostgreSQL schema & security (`database/`), documentation (`docs/`), and automated tests (`tests/`).

## Frontend Role-Based Dashboards

The frontend isolates three distinct role-based workspaces under `frontend/src/dashboards/`:

1. **Manager Dashboard (`src/dashboards/manager/`)** — Full operational, inventory, financial, staff, and audit control.
2. **Cashier Dashboard (`src/dashboards/cashier/`)** — POS checkout, payments, receipts, returns initiation, and permitted customer operations.
3. **Sales Person Dashboard (`src/dashboards/sales-person/`)** — Product catalog browsing, customer management, quotations, wholesale orders, and personal sales tracking.

Each dashboard owns its own `components/`, `layouts/`, `pages/`, `widgets/`, `hooks/`, `navigation/`, and `routes/`, while sharing UI primitives (`src/components/ui/`), layout shells (`src/components/shared/`), and centralized domain modules (`src/modules/`).

## Retail & Wholesale Dual-Channel Design

- Every product tracks `purchase_price`, `retail_price`, and `wholesale_price`.
- Customers are typed (`retail` vs `wholesale`) with optional `credit_limit` and running balance.
- Sales support `channel` (`retail` | `wholesale`), quotation conversion, discounts, partial payments, and multi-method settlement (`cash`, `zaad`, `edahab`, `bank_transfer`, `credit`).
- High-value electronics (phones, laptops, CCTV, solar inverters) support unit-level serial number and dual-IMEI tracking (`product_serial_numbers`) linked directly to `warranties`.

## Multi-Branch Readiness

All stock levels, sales, invoices, payments, expenses, and staff profiles reference `branches(id)`, with dedicated `stock_transfers` and `stock_transfer_items` tables ready for future branch expansion.
