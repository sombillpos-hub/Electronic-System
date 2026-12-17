-- 012_reports.sql
-- Reporting views with security_invoker = true so PostgreSQL RLS is always respected.

CREATE OR REPLACE VIEW public.v_daily_sales_summary
WITH (security_invoker = true) AS
SELECT
  branch_id,
  channel,
  DATE_TRUNC('day', created_at)::DATE AS sale_date,
  COUNT(*) AS total_orders,
  COALESCE(SUM(total_amount), 0) AS gross_sales,
  COALESCE(SUM(paid_amount), 0) AS collected_amount,
  COALESCE(SUM(balance_due), 0) AS outstanding_balance
FROM public.sales
GROUP BY branch_id, channel, DATE_TRUNC('day', created_at)::DATE;
