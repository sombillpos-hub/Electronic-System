-- 019_electronics_specialized.sql
-- Electronics-specific domain tables:
-- 1. Product condition grade & structured technical specs (RAM, storage, wattage, channels, etc.)
-- 2. Repair & service workshop tickets + spare parts usage
-- 3. Device trade-in / buy-back & swap inspections
-- 4. Product bundles / kits (Solar kits, CCTV kits, PC sets)
-- 5. Installment plans with guarantor (damiin) & payment schedules
-- 6. Compatible accessory cross-sell links

CREATE TYPE public.product_condition AS ENUM (
  'brand_new',
  'open_box',
  'refurbished',
  'used_grade_a',
  'used_grade_b'
);

CREATE TYPE public.repair_status AS ENUM (
  'received',
  'diagnosing',
  'waiting_parts',
  'repairing',
  'ready',
  'delivered',
  'cancelled'
);

CREATE TYPE public.trade_in_status AS ENUM (
  'inspected',
  'accepted',
  'applied_to_sale',
  'rejected'
);

-- 1. Extend products with condition grade and technical specifications JSONB
ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS condition public.product_condition NOT NULL DEFAULT 'brand_new',
  ADD COLUMN IF NOT EXISTS specs JSONB NOT NULL DEFAULT '{}'::jsonb;

CREATE INDEX IF NOT EXISTS idx_products_condition ON public.products(condition);
CREATE INDEX IF NOT EXISTS idx_products_specs_gin ON public.products USING GIN (specs);

-- 2. Repair & Service Workshop
CREATE TABLE public.repair_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_number TEXT NOT NULL UNIQUE,
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE RESTRICT,
  customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
  device_brand TEXT NOT NULL,
  device_model TEXT NOT NULL,
  serial_or_imei TEXT,
  fault_description TEXT NOT NULL,
  accessories_received TEXT,
  estimated_cost NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (estimated_cost >= 0),
  final_cost NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (final_cost >= 0),
  deposit_paid NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (deposit_paid >= 0),
  status public.repair_status NOT NULL DEFAULT 'received',
  technician_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  received_by UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  estimated_ready_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_repair_tickets_status ON public.repair_tickets(status, created_at DESC);
CREATE INDEX idx_repair_tickets_serial ON public.repair_tickets(serial_or_imei);

CREATE TABLE public.repair_parts_used (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID NOT NULL REFERENCES public.repair_tickets(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price NUMERIC(12, 2) NOT NULL CHECK (unit_price >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Device Trade-In / Buy-Back & Swap
CREATE TABLE public.trade_ins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trade_in_number TEXT NOT NULL UNIQUE,
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE RESTRICT,
  customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
  seller_full_name TEXT NOT NULL,
  seller_phone TEXT NOT NULL,
  seller_id_number TEXT,
  device_brand TEXT NOT NULL,
  device_model TEXT NOT NULL,
  serial_or_imei TEXT NOT NULL,
  condition public.product_condition NOT NULL DEFAULT 'used_grade_a',
  inspection_notes JSONB NOT NULL DEFAULT '{}'::jsonb,
  agreed_value NUMERIC(12, 2) NOT NULL CHECK (agreed_value >= 0),
  applied_sale_id UUID REFERENCES public.sales(id) ON DELETE SET NULL,
  converted_product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  status public.trade_in_status NOT NULL DEFAULT 'inspected',
  inspected_by UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_trade_ins_serial ON public.trade_ins(serial_or_imei);
CREATE INDEX idx_trade_ins_status ON public.trade_ins(status, created_at DESC);

-- 4. Product Bundles / Kits (Solar, CCTV, PC setups)
CREATE TABLE public.product_bundles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  sku TEXT NOT NULL UNIQUE,
  description TEXT,
  retail_price NUMERIC(12, 2) NOT NULL CHECK (retail_price >= 0),
  wholesale_price NUMERIC(12, 2) NOT NULL CHECK (wholesale_price >= 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.product_bundle_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bundle_id UUID NOT NULL REFERENCES public.product_bundles(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  UNIQUE (bundle_id, product_id)
);

-- 5. Installment Plans & Guarantor (Damiin)
CREATE TABLE public.installment_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_number TEXT NOT NULL UNIQUE,
  sale_id UUID NOT NULL UNIQUE REFERENCES public.sales(id) ON DELETE RESTRICT,
  customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE RESTRICT,
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE RESTRICT,
  total_amount NUMERIC(12, 2) NOT NULL CHECK (total_amount > 0),
  down_payment NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (down_payment >= 0),
  remaining_balance NUMERIC(12, 2) NOT NULL CHECK (remaining_balance >= 0),
  installment_count INTEGER NOT NULL CHECK (installment_count > 0),
  guarantor_name TEXT NOT NULL,
  guarantor_phone TEXT NOT NULL,
  guarantor_id_number TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'defaulted', 'cancelled')),
  created_by UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.installment_schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id UUID NOT NULL REFERENCES public.installment_plans(id) ON DELETE CASCADE,
  installment_number INTEGER NOT NULL CHECK (installment_number > 0),
  due_date DATE NOT NULL,
  amount_due NUMERIC(12, 2) NOT NULL CHECK (amount_due > 0),
  amount_paid NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (amount_paid >= 0),
  status public.payment_status NOT NULL DEFAULT 'unpaid',
  paid_at TIMESTAMPTZ,
  UNIQUE (plan_id, installment_number)
);

CREATE INDEX idx_installment_schedules_due ON public.installment_schedules(due_date, status);

-- 6. Compatible Accessories Cross-Sell
CREATE TABLE public.product_compatibilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  compatible_product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  relation_type TEXT NOT NULL DEFAULT 'accessory' CHECK (relation_type IN ('accessory', 'spare_part', 'alternative')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (product_id, compatible_product_id),
  CHECK (product_id <> compatible_product_id)
);

-- Enable RLS on all new tables
ALTER TABLE public.repair_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.repair_parts_used ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trade_ins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_bundles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_bundle_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.installment_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.installment_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_compatibilities ENABLE ROW LEVEL SECURITY;
