-- 018_realtime_views_and_rls.sql
-- Realtime notifications publication, secure inventory views (security_invoker = true),
-- and RLS policies for shifts, held carts, currency rates, inquiries, and WhatsApp logs.

-- Enable Supabase Realtime on notifications
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;
  END IF;
END $$;

-- Secure Inventory Views (always enforce caller RLS)
CREATE OR REPLACE VIEW public.v_low_stock_products
WITH (security_invoker = true) AS
SELECT
  p.id AS product_id,
  p.name,
  p.sku,
  il.branch_id,
  il.quantity,
  il.min_stock_level
FROM public.inventory_levels il
JOIN public.products p ON p.id = il.product_id
WHERE il.quantity <= il.min_stock_level
  AND p.status = 'active';

CREATE OR REPLACE VIEW public.v_dead_stock_products
WITH (security_invoker = true) AS
SELECT
  p.id AS product_id,
  p.name,
  p.sku,
  p.stock_quantity,
  p.purchase_price,
  MAX(s.created_at) AS last_sold_at
FROM public.products p
LEFT JOIN public.sale_items si ON si.product_id = p.id
LEFT JOIN public.sales s ON s.id = si.sale_id
WHERE p.stock_quantity > 0
  AND p.status = 'active'
GROUP BY p.id, p.name, p.sku, p.stock_quantity, p.purchase_price
HAVING MAX(s.created_at) IS NULL OR MAX(s.created_at) < NOW() - INTERVAL '60 days';

-- RLS: CASHIER SHIFTS
CREATE POLICY "shifts_select_own_or_manager"
  ON public.cashier_shifts FOR SELECT TO authenticated
  USING (private.get_user_role() = 'manager' OR cashier_id = (SELECT auth.uid()));

CREATE POLICY "shifts_insert_cashier_or_manager"
  ON public.cashier_shifts FOR INSERT TO authenticated
  WITH CHECK (private.get_user_role() IN ('manager', 'cashier') AND cashier_id = (SELECT auth.uid()));

CREATE POLICY "shifts_update_own_or_manager"
  ON public.cashier_shifts FOR UPDATE TO authenticated
  USING (private.get_user_role() = 'manager' OR cashier_id = (SELECT auth.uid()))
  WITH CHECK (private.get_user_role() = 'manager' OR cashier_id = (SELECT auth.uid()));

-- RLS: HELD CARTS
CREATE POLICY "held_carts_own_or_manager"
  ON public.held_carts FOR ALL TO authenticated
  USING (private.get_user_role() = 'manager' OR cashier_id = (SELECT auth.uid()))
  WITH CHECK (private.get_user_role() = 'manager' OR cashier_id = (SELECT auth.uid()));

-- RLS: CURRENCY RATES
CREATE POLICY "currency_rates_read_staff"
  ON public.currency_rates FOR SELECT TO authenticated
  USING (private.get_user_role() IS NOT NULL);

CREATE POLICY "currency_rates_write_manager"
  ON public.currency_rates FOR ALL TO authenticated
  USING (private.get_user_role() = 'manager')
  WITH CHECK (private.get_user_role() = 'manager');

-- RLS: WEBSITE INQUIRIES (anon can submit public inquiries; staff manage them)
CREATE POLICY "website_inquiries_public_insert"
  ON public.website_inquiries FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'new');

CREATE POLICY "website_inquiries_staff_select"
  ON public.website_inquiries FOR SELECT TO authenticated
  USING (private.get_user_role() IN ('manager', 'sales_person'));

CREATE POLICY "website_inquiries_staff_update"
  ON public.website_inquiries FOR UPDATE TO authenticated
  USING (private.get_user_role() IN ('manager', 'sales_person'))
  WITH CHECK (private.get_user_role() IN ('manager', 'sales_person'));

-- RLS: WHATSAPP MESSAGES
CREATE POLICY "whatsapp_select_staff"
  ON public.whatsapp_messages FOR SELECT TO authenticated
  USING (private.get_user_role() IN ('manager', 'cashier', 'sales_person'));

CREATE POLICY "whatsapp_insert_staff"
  ON public.whatsapp_messages FOR INSERT TO authenticated
  WITH CHECK (
    private.get_user_role() IN ('manager', 'cashier', 'sales_person')
    AND sent_by = (SELECT auth.uid())
  );
