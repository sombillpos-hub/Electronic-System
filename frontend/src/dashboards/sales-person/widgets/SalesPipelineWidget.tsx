import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const SALES_CAPABILITIES = [
  { name: 'Product Browsing', detail: 'Search electronics by brand, model, category, retail & wholesale tiers' },
  { name: 'Customer Management', detail: 'Onboard and follow up with retail & wholesale buyers' },
  { name: 'Quotations & Bulk Orders', detail: 'Draft multi-item quotes and convert to wholesale orders' },
  { name: 'Personal Sales Tracking', detail: 'Track your own orders, conversions, and payment status' },
];

export function SalesPipelineWidget() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {SALES_CAPABILITIES.map((cap) => (
        <Card key={cap.name}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold">{cap.name}</CardTitle>
            <Badge variant="outline">Ready</Badge>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{cap.detail}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
