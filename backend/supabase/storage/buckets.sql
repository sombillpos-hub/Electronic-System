-- Supabase Storage bucket definitions (run via Supabase Dashboard or migration)
-- Buckets: product-images (public read, manager write), receipts-invoices (private), expense-receipts (private)

INSERT INTO storage.buckets (id, name, public)
VALUES
  ('product-images', 'product-images', TRUE),
  ('invoices-pdfs', 'invoices-pdfs', FALSE),
  ('expense-receipts', 'expense-receipts', FALSE)
ON CONFLICT (id) DO NOTHING;
