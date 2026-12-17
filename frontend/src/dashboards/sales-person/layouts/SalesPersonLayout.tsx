import { Outlet } from 'react-router-dom';
import { DashboardShell } from '@/components/shared/DashboardShell';
import { salesPersonNavigation } from '@/dashboards/sales-person/navigation/salesPersonNav';

export function SalesPersonLayout() {
  return (
    <DashboardShell
      role="sales_person"
      roleLabel="Sales Portal"
      dashboardTitle="Sales Person Dashboard"
      accentClassName="bg-violet-600"
      sections={salesPersonNavigation}
    >
      <Outlet />
    </DashboardShell>
  );
}
