-- 015_rls_policies.sql
-- Role-Based Access Control (RBAC) Row Level Security policies across all tables.

-- PROFILES, BRANCHES, SETTINGS
CREATE POLICY "profiles_select_own_or_manager"
  ON public.profiles FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = id OR private.get_user_role() = 'manager');

CREATE POLICY "profiles_update_manager_only"
  ON public.profiles FOR UPDATE TO authenticated
  USING (private.get_user_role() = 'manager')
  WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "branches_select_staff"
  ON public.branches FOR SELECT TO authenticated
  USING (private.get_user_role() IS NOT NULL);

CREATE POLICY "branches_write_manager"
  ON public.branches FOR ALL TO authenticated
  USING (private.get_user_role() = 'manager')
  WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "settings_read_staff"
  ON public.system_settings FOR SELECT TO authenticated
  USING (private.get_user_role() IS NOT NULL);

CREATE POLICY "settings_write_manager"
  ON public.system_settings FOR ALL TO authenticated
  USING (private.get_user_role() = 'manager')
  WITH CHECK (private.get_user_role() = 'manager');

-- CATALOG & INVENTORY
CREATE POLICY "categories_read_staff" ON public.categories FOR SELECT TO authenticated USING (private.get_user_role() IS NOT NULL);
CREATE POLICY "categories_write_manager" ON public.categories FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "subcategories_read_staff" ON public.subcategories FOR SELECT TO authenticated USING (private.get_user_role() IS NOT NULL);
CREATE POLICY "subcategories_write_manager" ON public.subcategories FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "brands_read_staff" ON public.brands FOR SELECT TO authenticated USING (private.get_user_role() IS NOT NULL);
CREATE POLICY "brands_write_manager" ON public.brands FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "products_read_staff" ON public.products FOR SELECT TO authenticated USING (private.get_user_role() IS NOT NULL);
CREATE POLICY "products_write_manager" ON public.products FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "product_images_read_staff" ON public.product_images FOR SELECT TO authenticated USING (private.get_user_role() IS NOT NULL);
CREATE POLICY "product_images_write_manager" ON public.product_images FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "inventory_read_staff" ON public.inventory_levels FOR SELECT TO authenticated USING (private.get_user_role() IS NOT NULL);
CREATE POLICY "inventory_write_manager" ON public.inventory_levels FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "stock_adjustments_manager" ON public.stock_adjustments FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');
CREATE POLICY "stock_transfers_manager" ON public.stock_transfers FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');
CREATE POLICY "stock_transfer_items_manager" ON public.stock_transfer_items FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "serials_read_staff" ON public.product_serial_numbers FOR SELECT TO authenticated USING (private.get_user_role() IS NOT NULL);
CREATE POLICY "serials_write_manager" ON public.product_serial_numbers FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');

-- SUPPLIERS, PURCHASES, CUSTOMERS
CREATE POLICY "suppliers_manager" ON public.suppliers FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');
CREATE POLICY "purchases_manager" ON public.purchases FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');
CREATE POLICY "purchase_items_manager" ON public.purchase_items FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "customers_read_staff" ON public.customers FOR SELECT TO authenticated USING (private.get_user_role() IN ('manager', 'cashier', 'sales_person'));
CREATE POLICY "customers_insert_staff" ON public.customers FOR INSERT TO authenticated WITH CHECK (private.get_user_role() IN ('manager', 'cashier', 'sales_person'));
CREATE POLICY "customers_update_manager_sales" ON public.customers FOR UPDATE TO authenticated USING (private.get_user_role() IN ('manager', 'sales_person')) WITH CHECK (private.get_user_role() IN ('manager', 'sales_person'));

-- QUOTATIONS, SALES, INVOICES, PAYMENTS, DEBTS
CREATE POLICY "quotations_select_scoped" ON public.quotations FOR SELECT TO authenticated
  USING (private.get_user_role() IN ('manager', 'cashier') OR (private.get_user_role() = 'sales_person' AND created_by = (SELECT auth.uid())));
CREATE POLICY "quotations_insert_manager_sales" ON public.quotations FOR INSERT TO authenticated
  WITH CHECK (private.get_user_role() IN ('manager', 'sales_person') AND created_by = (SELECT auth.uid()));
CREATE POLICY "quotations_update_owner_manager" ON public.quotations FOR UPDATE TO authenticated
  USING (private.get_user_role() = 'manager' OR (private.get_user_role() = 'sales_person' AND created_by = (SELECT auth.uid())))
  WITH CHECK (private.get_user_role() = 'manager' OR (private.get_user_role() = 'sales_person' AND created_by = (SELECT auth.uid())));

CREATE POLICY "quotation_items_select" ON public.quotation_items FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.quotations q WHERE q.id = quotation_items.quotation_id AND (private.get_user_role() IN ('manager', 'cashier') OR q.created_by = (SELECT auth.uid()))));

CREATE POLICY "sales_select_scoped" ON public.sales FOR SELECT TO authenticated
  USING (private.get_user_role() IN ('manager', 'cashier') OR (private.get_user_role() = 'sales_person' AND sold_by = (SELECT auth.uid())));
CREATE POLICY "sales_insert_staff" ON public.sales FOR INSERT TO authenticated
  WITH CHECK (private.get_user_role() IN ('manager', 'cashier', 'sales_person') AND sold_by = (SELECT auth.uid()));
CREATE POLICY "sales_update_manager_cashier" ON public.sales FOR UPDATE TO authenticated
  USING (private.get_user_role() IN ('manager', 'cashier')) WITH CHECK (private.get_user_role() IN ('manager', 'cashier'));

CREATE POLICY "sale_items_select" ON public.sale_items FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.sales s WHERE s.id = sale_items.sale_id AND (private.get_user_role() IN ('manager', 'cashier') OR s.sold_by = (SELECT auth.uid()))));

CREATE POLICY "invoices_manager_cashier" ON public.invoices FOR SELECT TO authenticated USING (private.get_user_role() IN ('manager', 'cashier'));
CREATE POLICY "invoices_insert_manager_cashier" ON public.invoices FOR INSERT TO authenticated WITH CHECK (private.get_user_role() IN ('manager', 'cashier'));

CREATE POLICY "payments_read_manager_cashier" ON public.payments FOR SELECT TO authenticated USING (private.get_user_role() IN ('manager', 'cashier'));
CREATE POLICY "payments_insert_manager_cashier" ON public.payments FOR INSERT TO authenticated WITH CHECK (private.get_user_role() IN ('manager', 'cashier') AND received_by = (SELECT auth.uid()));

CREATE POLICY "debts_read_manager_cashier" ON public.debts_credits FOR SELECT TO authenticated USING (private.get_user_role() IN ('manager', 'cashier'));
CREATE POLICY "debts_write_manager" ON public.debts_credits FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');

-- EXPENSES, FINANCE, RETURNS, WARRANTIES, NOTIFICATIONS, AUDIT LOGS
CREATE POLICY "expenses_manager" ON public.expenses FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');
CREATE POLICY "finance_ledger_manager" ON public.finance_ledger FOR ALL TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "returns_read_manager_cashier" ON public.returns_refunds FOR SELECT TO authenticated USING (private.get_user_role() IN ('manager', 'cashier'));
CREATE POLICY "returns_insert_manager_cashier" ON public.returns_refunds FOR INSERT TO authenticated WITH CHECK (private.get_user_role() IN ('manager', 'cashier') AND requested_by = (SELECT auth.uid()));
CREATE POLICY "returns_update_manager" ON public.returns_refunds FOR UPDATE TO authenticated USING (private.get_user_role() = 'manager') WITH CHECK (private.get_user_role() = 'manager');

CREATE POLICY "warranties_read_staff" ON public.warranties FOR SELECT TO authenticated USING (private.get_user_role() IS NOT NULL);
CREATE POLICY "warranties_write_manager_cashier" ON public.warranties FOR ALL TO authenticated USING (private.get_user_role() IN ('manager', 'cashier')) WITH CHECK (private.get_user_role() IN ('manager', 'cashier'));

CREATE POLICY "notifications_own_select" ON public.notifications FOR SELECT TO authenticated USING (recipient_id = (SELECT auth.uid()));
CREATE POLICY "notifications_own_update" ON public.notifications FOR UPDATE TO authenticated USING (recipient_id = (SELECT auth.uid())) WITH CHECK (recipient_id = (SELECT auth.uid()));

CREATE POLICY "audit_logs_manager_read" ON public.audit_logs FOR SELECT TO authenticated USING (private.get_user_role() = 'manager');
