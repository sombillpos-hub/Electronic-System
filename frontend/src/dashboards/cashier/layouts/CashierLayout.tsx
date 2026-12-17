import { Outlet } from 'react-router-dom';
import { DashboardShell } from '@/components/shared/DashboardShell';
import { cashierNavigation } from '@/dashboards/cashier/navigation/cashierNav';

export function CashierLayout() {
  return (
    <DashboardShell
      role="cashier"
      roleLabel="Cashier Terminal"
      dashboardTitle="Cashier Dashboard"
      accentClassName="bg-emerald-600"
      sections={cashierNavigation}
    >
      <Outlet />
    </DashboardShell>
  );
}
