import { Outlet } from 'react-router-dom';
import { DashboardShell } from '@/components/shared/DashboardShell';
import { managerNavigation } from '@/dashboards/manager/navigation/managerNav';

export function ManagerLayout() {
  return (
    <DashboardShell
      role="manager"
      roleLabel="Manager Portal"
      dashboardTitle="Manager Dashboard"
      accentClassName="bg-blue-600"
      sections={managerNavigation}
    >
      <Outlet />
    </DashboardShell>
  );
}
