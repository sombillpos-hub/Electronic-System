import type { RouteObject } from 'react-router-dom';
import { CashierLayout } from '@/dashboards/cashier/layouts/CashierLayout';
import { CashierOverviewPage } from '@/dashboards/cashier/pages/CashierOverviewPage';
import { ModulePlaceholder } from '@/components/shared/ModulePlaceholder';

function cashierModule(title: string, description: string, modulePath: string, capabilities: string[]) {
  return (
    <ModulePlaceholder
      title={title}
      description={description}
      modulePath={modulePath}
      plannedCapabilities={capabilities}
    />
  );
}

export const cashierRoutes: RouteObject = {
  path: '/cashier',
  element: <CashierLayout />,
  children: [
    { index: true, element: <CashierOverviewPage /> },
    { path: 'pos', element: cashierModule('Point of Sale (POS)', 'High-speed checkout terminal for electronics sales.', 'src/modules/pos', ['Barcode & IMEI scan to cart', 'Retail & wholesale pricing', 'Split & partial settlement']) },
    { path: 'sales', element: cashierModule('Sales Transactions', 'Review completed and pending counter transactions.', 'src/modules/sales', ['Daily transaction register', 'Receipt reprint']) },
    { path: 'payments', element: cashierModule('Payments Collection', 'Record payments for sales and open balances.', 'src/modules/payments', ['Cash, ZAAD, eDahab, bank', 'Partial payment tracking']) },
    { path: 'receipts', element: cashierModule('Invoices & Receipts', 'Issue and reprint customer receipts and invoices.', 'src/modules/invoices', ['Thermal receipts', 'A4 wholesale invoices']) },
    { path: 'customers', element: cashierModule('Customers (Counter Access)', 'Search and create permitted customer profiles.', 'src/modules/customers', ['Quick checkout customer creation', 'Balance visibility']) },
    { path: 'serial-lookup', element: cashierModule('Serial / IMEI Lookup', 'Verify serialized units during checkout.', 'src/modules/serial-numbers', ['Instant serial/IMEI status check', 'Warranty verification']) },
    { path: 'repairs', element: cashierModule('Repair Intake', 'Log customer repair tickets and collect repair deposits.', 'src/modules/repairs', ['Device intake & fault logging', 'Deposit receipt printing']) },
    { path: 'trade-ins', element: cashierModule('Trade-In Intake', 'Record device trade-in inspection and seller details.', 'src/modules/trade-ins', ['IMEI & seller verification', 'Manager valuation handoff']) },
    { path: 'returns', element: cashierModule('Returns & Refunds', 'Initiate permitted customer returns at the counter.', 'src/modules/returns', ['Invoice & serial verification', 'Manager approval handoff']) },
    { path: 'notifications', element: cashierModule('Notifications', 'Order handoffs from sales staff and counter alerts.', 'src/modules/notifications', ['Incoming wholesale orders', 'Shift reminders']) },
  ],
};
