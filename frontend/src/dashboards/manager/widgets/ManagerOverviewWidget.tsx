import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const MANAGER_DOMAINS = [
  { name: 'Catalog & IMEI Tracking', detail: 'Products, categories, brands, barcodes, serial numbers' },
  { name: 'Inventory & Transfers', detail: 'Stock levels, adjustments, multi-branch transfer architecture' },
  { name: 'Retail & Wholesale Sales', detail: 'POS, quotations, bulk orders, returns, warranties' },
  { name: 'Finance & Compliance', detail: 'Invoices, payments, debts/credits, expenses, audit logs' },
];

export function ManagerOverviewWidget() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {MANAGER_DOMAINS.map((domain) => (
        <Card key={domain.name}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold">{domain.name}</CardTitle>
            <Badge variant="outline">Ready</Badge>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{domain.detail}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
