-- 011_serial_numbers.sql
-- Unit-level serial number and dual-SIM IMEI tracking linked to sales and warranties.

CREATE TABLE public.product_serial_numbers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE RESTRICT,
  serial_number TEXT NOT NULL UNIQUE,
  imei_primary TEXT UNIQUE,
  imei_secondary TEXT UNIQUE,
  status public.serial_unit_status NOT NULL DEFAULT 'in_stock',
  sale_item_id UUID REFERENCES public.sale_items(id) ON DELETE SET NULL,
  warranty_id UUID REFERENCES public.warranties(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_serials_product_branch ON public.product_serial_numbers(product_id, branch_id);
CREATE INDEX idx_serials_status ON public.product_serial_numbers(status);

ALTER TABLE public.product_serial_numbers ENABLE ROW LEVEL SECURITY;
