-- 006_customers.sql
-- Retail and wholesale customer accounts with credit limits.

CREATE TABLE public.customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  company_name TEXT,
  customer_type public.customer_type NOT NULL DEFAULT 'retail',
  phone TEXT NOT NULL,
  email CITEXT,
  address TEXT,
  credit_limit NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (credit_limit >= 0),
  current_balance NUMERIC(12, 2) NOT NULL DEFAULT 0,
  assigned_sales_person_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_customers_type ON public.customers(customer_type);
CREATE INDEX idx_customers_phone ON public.customers(phone);
CREATE INDEX idx_customers_sales_person ON public.customers(assigned_sales_person_id);

ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
