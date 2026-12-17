-- 016_pos_shifts_and_held_carts.sql
-- Cashier register shifts, held POS carts, sale idempotency protection, and unit cost snapshots.

CREATE TABLE public.cashier_shifts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE RESTRICT,
  cashier_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  opening_float_usd NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (opening_float_usd >= 0),
  opening_float_slsh NUMERIC(14, 2) NOT NULL DEFAULT 0 CHECK (opening_float_slsh >= 0),
  closing_cash_usd NUMERIC(12, 2),
  closing_cash_slsh NUMERIC(14, 2),
  expected_cash_usd NUMERIC(12, 2),
  variance_usd NUMERIC(12, 2),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed')),
  notes TEXT,
  opened_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  closed_at TIMESTAMPTZ
);

CREATE INDEX idx_cashier_shifts_cashier_status ON public.cashier_shifts(cashier_id, status);
CREATE INDEX idx_cashier_shifts_branch_opened ON public.cashier_shifts(branch_id, opened_at DESC);

CREATE TABLE public.held_carts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE RESTRICT,
  cashier_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
  channel public.sale_channel NOT NULL DEFAULT 'retail',
  label TEXT,
  items_payload JSONB NOT NULL DEFAULT '[]'::jsonb,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_held_carts_cashier ON public.held_carts(cashier_id, created_at DESC);

-- Prevent accidental duplicate sales under poor network conditions
ALTER TABLE public.sales
  ADD COLUMN IF NOT EXISTS idempotency_key UUID UNIQUE,
  ADD COLUMN IF NOT EXISTS shift_id UUID REFERENCES public.cashier_shifts(id) ON DELETE SET NULL;

-- Preserve historical COGS at time of sale so profit reports stay accurate
ALTER TABLE public.sale_items
  ADD COLUMN IF NOT EXISTS unit_cost_snapshot NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (unit_cost_snapshot >= 0);

ALTER TABLE public.cashier_shifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.held_carts ENABLE ROW LEVEL SECURITY;
