import { PageHeader } from '@/components/shared/PageHeader';
import { ManagerWelcomeBanner } from '@/dashboards/manager/components/ManagerWelcomeBanner';
import { ManagerOverviewWidget } from '@/dashboards/manager/widgets/ManagerOverviewWidget';
import { useManagerSummary } from '@/dashboards/manager/hooks/useManagerSummary';
import { Badge } from '@/components/ui/badge';

export function ManagerOverviewPage() {
  const { isConnected, branchMode } = useManagerSummary();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manager Overview"
        description="Executive workspace for Hargeisa Electronics — Retail & Wholesale management."
        actions={
          <Badge variant={isConnected ? 'default' : 'outline'}>
            {branchMode}
          </Badge>
        }
      />
      <ManagerWelcomeBanner />
      <ManagerOverviewWidget />
    </div>
  );
}
