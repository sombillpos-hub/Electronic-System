import { ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function CashierShiftBanner() {
  return (
    <Card className="border-emerald-200/70 bg-gradient-to-r from-emerald-50/80 to-background dark:border-emerald-900/50 dark:from-emerald-950/30">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-emerald-600" />
            <CardTitle>Cashier POS &amp; Settlement Workspace</CardTitle>
          </div>
          <CardDescription>
            Dedicated counter interface for POS checkout, payment collection, receipt printing, and
            permitted customer operations.
          </CardDescription>
        </div>
        <Badge variant="secondary">Counter Role</Badge>
      </CardHeader>
      <CardContent className="text-xs text-muted-foreground">
        Connect Supabase to load active register shifts, live inventory lookup, and payment records.
      </CardContent>
    </Card>
  );
}
