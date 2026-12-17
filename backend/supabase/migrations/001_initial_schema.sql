-- 001_initial_schema.sql
-- Core extensions, private schema, domain enums, branches, and updated_at trigger.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "citext";

CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC;
GRANT USAGE ON SCHEMA private TO authenticated;

CREATE TYPE public.user_role AS ENUM ('manager', 'cashier', 'sales_person');
CREATE TYPE public.sale_channel AS ENUM ('retail', 'wholesale');
CREATE TYPE public.customer_type AS ENUM ('retail', 'wholesale');
CREATE TYPE public.product_status AS ENUM ('active', 'inactive', 'discontinued', 'out_of_stock');
CREATE TYPE public.serial_unit_status AS ENUM ('in_stock', 'sold', 'returned', 'under_warranty', 'defective');
CREATE TYPE public.payment_status AS ENUM ('unpaid', 'partial', 'paid', 'refunded');
CREATE TYPE public.payment_method AS ENUM ('cash', 'zaad', 'edahab', 'bank_transfer', 'credit');
CREATE TYPE public.quotation_status AS ENUM ('draft', 'sent', 'approved', 'converted', 'expired', 'cancelled');
CREATE TYPE public.transfer_status AS ENUM ('draft', 'in_transit', 'received', 'cancelled');
CREATE TYPE public.adjustment_reason AS ENUM ('damaged', 'lost', 'audit_correction', 'opening_balance', 'return_restock');
CREATE TYPE public.warranty_status AS ENUM ('active', 'claimed', 'in_repair', 'replaced', 'expired', 'void');
CREATE TYPE public.return_status AS ENUM ('pending', 'approved', 'refunded', 'rejected');

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TABLE public.branches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT 'Hargeisa',
  address TEXT,
  phone TEXT,
  is_main BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_branches_updated_at
  BEFORE UPDATE ON public.branches
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.system_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key TEXT NOT NULL UNIQUE,
  setting_value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_settings ENABLE ROW LEVEL SECURITY;
