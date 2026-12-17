import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const CASHIER_CAPABILITIES = [
  { name: 'POS Checkout', detail: 'Fast barcode & IMEI scanning for retail and wholesale checkout' },
  { name: 'Multi-Method Payments', detail: 'Cash, ZAAD, eDahab, bank transfer, and partial payments' },
  { name: 'Receipts & Invoices', detail: 'Instant thermal receipts and invoice settlement' },
  { name: 'Customer Counter Lookup', detail: 'Permitted customer registration and balance lookup' },
];

export function CashierRegisterWidget() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {CASHIER_CAPABILITIES.map((cap) => (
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
