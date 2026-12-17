-- Reference seed: Default Hargeisa Main Branch and core electronics categories.
-- Safe to run idempotently on initial bootstrap.

INSERT INTO public.branches (code, name, city, is_main, is_active)
VALUES ('HGA-MAIN', 'Hargeisa Main Branch', 'Hargeisa', TRUE, TRUE)
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.categories (name, slug)
VALUES
  ('Mobile Phones', 'mobile-phones'),
  ('Computers & Laptops', 'computers-laptops'),
  ('Televisions', 'televisions'),
  ('Home Appliances', 'home-appliances'),
  ('Networking Devices', 'networking-devices'),
  ('Gaming Devices', 'gaming-devices'),
  ('Cameras & CCTV', 'cameras-cctv'),
  ('Audio Equipment', 'audio-equipment'),
  ('Solar Systems', 'solar-systems'),
  ('Electrical Accessories', 'electrical-accessories'),
  ('Office Electronics', 'office-electronics'),
  ('Storage Devices', 'storage-devices')
ON CONFLICT (slug) DO NOTHING;
