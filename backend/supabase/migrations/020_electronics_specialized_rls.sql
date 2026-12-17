-- 020_electronics_specialized_rls.sql
-- Row Level Security policies for repairs, trade-ins, bundles, installments, and compatibilities.

-- REPAIR TICKETS & PARTS
CREATE POLICY "repair_tickets_read_staff"
  ON public.repair_tickets FOR SELECT TO authenticated
  USING (private.get_user_role() IS NOT NULL);

CREATE POLICY "repair_tickets_insert_manager_cashier"
  ON public.repair_tickets FOR INSERT TO authenticated
  WITH CHECK (
    private.get_user_role() IN ('manager', 'cashier')
    AND received_by = (SELECT auth.uid())
  );

CREATE POLICY "repair_tickets_update_manager_cashier"
  ON public.repair_tickets FOR UPDATE TO authenticated
  USING (private.get_user_role() IN ('manager', 'cashier'))
  WITH CHECK (private.get_user_role() IN ('manager', 'cashier'));

CREATE POLICY "repair_parts_read_staff"
  ON public.repair_parts_used FOR SELECT TO authenticated
  USING (private.get_user_role() IS NOT NULL);

CREATE POLICY "repair_parts_write_manager_cashier"
  ON public.repair_parts_used FOR ALL TO authenticated
  USING (private.get_user_role() IN ('manager', 'cashier'))
  WITH CHECK (private.get_user_role() IN ('manager', 'cashier'));

-- TRADE-INS
CREATE POLICY "trade_ins_read_staff"
  ON public.trade_ins FOR SELECT TO authenticated
  USING (private.get_user_role() IS NOT NULL);

CREATE POLICY "trade_ins_insert_manager_cashier"
  ON public.trade_ins FOR INSERT TO authenticated
  WITH CHECK (
    private.get_user_role() IN ('manager', 'cashier')
    AND inspected_by = (SELECT auth.uid())
  );

CREATE POLICY "trade_ins_update_manager_only"
  ON public.trade_ins FOR UPDATE TO authenticated
  USING (private.get_user_role() = 'manager')
  WITH CHECK (private.get_user_role() = 'manager');

-- PRODUCT BUNDLES / KITS
CREATE POLICY "bundles_read_staff"
  ON public.product_bundles FOR SELECT TO authenticated
  USING (private.get_user_role() IS NOT NULL);

CREATE POLICY "bundles_write_manager"
  ON public.product_bundles FOR ALL TO authenticated
  USING (private.get_user_role() = 'manager')
  WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "bundle_items_read_staff"
  ON public.product_bundle_items FOR SELECT TO authenticated
  USING (private.get_user_role() IS NOT NULL);

CREATE POLICY "bundle_items_write_manager"
  ON public.product_bundle_items FOR ALL TO authenticated
  USING (private.get_user_role() = 'manager')
  WITH CHECK (private.get_user_role() = 'manager');

-- INSTALLMENT PLANS & SCHEDULES
CREATE POLICY "installment_plans_read_manager_cashier"
  ON public.installment_plans FOR SELECT TO authenticated
  USING (private.get_user_role() IN ('manager', 'cashier'));

CREATE POLICY "installment_plans_write_manager"
  ON public.installment_plans FOR ALL TO authenticated
  USING (private.get_user_role() = 'manager')
  WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "installment_schedules_read_manager_cashier"
  ON public.installment_schedules FOR SELECT TO authenticated
  USING (private.get_user_role() IN ('manager', 'cashier'));

CREATE POLICY "installment_schedules_update_manager_cashier"
  ON public.installment_schedules FOR UPDATE TO authenticated
  USING (private.get_user_role() IN ('manager', 'cashier'))
  WITH CHECK (private.get_user_role() IN ('manager', 'cashier'));

-- COMPATIBLE ACCESSORIES
CREATE POLICY "compatibilities_read_staff"
  ON public.product_compatibilities FOR SELECT TO authenticated
  USING (private.get_user_role() IS NOT NULL);

CREATE POLICY "compatibilities_write_manager"
  ON public.product_compatibilities FOR ALL TO authenticated
  USING (private.get_user_role() = 'manager')
  WITH CHECK (private.get_user_role() = 'manager');
