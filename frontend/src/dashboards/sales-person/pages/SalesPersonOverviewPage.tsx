import { PageHeader } from '@/components/shared/PageHeader';
import { SalesChannelBanner } from '@/dashboards/sales-person/components/SalesChannelBanner';
import { SalesPipelineWidget } from '@/dashboards/sales-person/widgets/SalesPipelineWidget';
import { useSalesPersonWorkspace } from '@/dashboards/sales-person/hooks/useSalesPersonWorkspace';
import { Badge } from '@/components/ui/badge';

export function SalesPersonOverviewPage() {
  const { focusAreas } = useSalesPersonWorkspace();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Sales Person Overview"
        description="Product catalog, customer relations, quotations, and wholesale order tracking."
        actions={<Badge variant="outline">{focusAreas.length} Core Workflows</Badge>}
      />
      <SalesChannelBanner />
      <SalesPipelineWidget />
    </div>
  );
}
