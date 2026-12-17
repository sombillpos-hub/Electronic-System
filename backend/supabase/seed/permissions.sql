-- Reference seed: Default system settings and role permission metadata.

INSERT INTO public.system_settings (setting_key, setting_value)
VALUES
  ('business_profile', '{"name": "Hargeisa Electronics", "city": "Hargeisa", "country": "Somaliland"}'::jsonb),
  ('currencies', '{"default": "USD", "secondary": "SLSH"}'::jsonb),
  ('roles', '{"manager": "full_access", "cashier": "pos_payments_receipts", "sales_person": "catalog_customers_quotes_wholesale"}'::jsonb)
ON CONFLICT (setting_key) DO NOTHING;
