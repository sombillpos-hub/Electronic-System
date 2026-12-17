import type { RouteObject } from 'react-router-dom';
import { SalesPersonLayout } from '@/dashboards/sales-person/layouts/SalesPersonLayout';
import { SalesPersonOverviewPage } from '@/dashboards/sales-person/pages/SalesPersonOverviewPage';
import { ModulePlaceholder } from '@/components/shared/ModulePlaceholder';

function salesModule(title: string, description: string, modulePath: string, capabilities: string[]) {
  return (
    <ModulePlaceholder
      title={title}
      description={description}
      modulePath={modulePath}
      plannedCapabilities={capabilities}
    />
  );
}

export const salesPersonRoutes: RouteObject = {
  path: '/sales',
  element: <SalesPersonLayout />,
  children: [
    { index: true, element: <SalesPersonOverviewPage /> },
    { path: 'catalog', element: salesModule('Product Catalog', 'Browse real-time stock, specs, retail & wholesale pricing.', 'src/modules/products', ['Search by SKU, brand, model, category', 'Live branch stock availability']) },
    { path: 'customers', element: salesModule('Customers', 'Manage retail and wholesale customer accounts.', 'src/modules/customers', ['Customer onboarding & contacts', 'Order history & credit visibility']) },
    { path: 'quotations', element: salesModule('Quotations', 'Create and share formal retail & wholesale quotes.', 'src/modules/wholesale', ['Multi-line quote builder', 'Convert quote to order']) },
    { path: 'wholesale-orders', element: salesModule('Wholesale Orders', 'Submit and track B2B bulk electronics orders.', 'src/modules/wholesale', ['Bulk pricing & quantity discounts', 'Handoff to Cashier/Manager']) },
    { path: 'my-sales', element: salesModule('My Sales Performance', 'Track your personal sales history and order statuses.', 'src/modules/reports', ['Personal order volume', 'RLS-scoped to authenticated user']) },
    { path: 'notifications', element: salesModule('Notifications', 'Quote approvals, stock alerts, and order updates.', 'src/modules/notifications', ['Wholesale confirmations', 'Restock notifications']) },
  ],
};
