import { PageHeader } from '@/components/shared/PageHeader';
import { CashierShiftBanner } from '@/dashboards/cashier/components/CashierShiftBanner';
import { CashierRegisterWidget } from '@/dashboards/cashier/widgets/CashierRegisterWidget';
import { useCashierSession } from '@/dashboards/cashier/hooks/useCashierSession';
import { Badge } from '@/components/ui/badge';

export function CashierOverviewPage() {
  const { supportedPaymentMethods } = useCashierSession();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Cashier Overview"
        description="POS checkout, payment collection, and receipt management."
        actions={<Badge variant="outline">{supportedPaymentMethods.length} Payment Channels</Badge>}
      />
      <CashierShiftBanner />
      <CashierRegisterWidget />
    </div>
  );
}
