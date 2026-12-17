import type { RouteObject } from 'react-router-dom';
import { ManagerLayout } from '@/dashboards/manager/layouts/ManagerLayout';
import { ManagerOverviewPage } from '@/dashboards/manager/pages/ManagerOverviewPage';
import { ModulePlaceholder } from '@/components/shared/ModulePlaceholder';
import {
  ProductsPage,
  CreateProductPage,
  EditProductPage,
  ProductDetailsPage,
} from '@/modules/products';

function managerModule(title: string, description: string, modulePath: string, capabilities: string[]) {
  return (
    <ModulePlaceholder
      title={title}
      description={description}
      modulePath={modulePath}
      plannedCapabilities={capabilities}
    />
  );
}

export const managerRoutes: RouteObject = {
  path: '/manager',
  element: <ManagerLayout />,
  children: [
    { index: true, element: <ManagerOverviewPage /> },
    { path: 'products', element: <ProductsPage /> },
    { path: 'products/new', element: <CreateProductPage /> },
    { path: 'products/:id', element: <ProductDetailsPage /> },
    { path: 'products/:id/edit', element: <EditProductPage /> },
    { path: 'bundles', element: managerModule('Product Bundles & Kits', 'Create Solar kits, CCTV packages, and PC setups with auto-stock deduction.', 'src/modules/bundles', ['Multi-item kit pricing (retail & wholesale)', 'Automatic component inventory deduction']) },
    { path: 'repairs', element: managerModule('Repair & Service Workshop', 'Manage device intake tickets, technician assignments, and spare parts.', 'src/modules/repairs', ['Ticket workflow (received → diagnosing → ready → delivered)', 'Spare parts deduction & deposit tracking']) },
    { path: 'trade-ins', element: managerModule('Device Trade-In & Buy-Back', 'Inspect used phones/laptops, record seller ID, and apply trade-in credit.', 'src/modules/trade-ins', ['Condition grading & battery/screen inspection', 'Auto-apply credit to new sale & restock used unit']) },
    { path: 'installments', element: managerModule('Installment Plans & Guarantors', 'Structured payment plans with guarantor (damiin) tracking and reminders.', 'src/modules/installments', ['Guarantor (damiin) capture & down payment', 'Scheduled due dates & WhatsApp reminders']) },
    { path: 'categories', element: managerModule('Categories & Subcategories', 'Organize all electronics categories and subcategories.', 'src/modules/categories', ['Parent & subcategory tree', 'Category defaults']) },
    { path: 'brands', element: managerModule('Brands Management', 'Maintain electronics brands and manufacturers.', 'src/modules/brands', ['Brand profiles & logos', 'Brand product catalog']) },
    { path: 'inventory', element: managerModule('Inventory Management', 'Branch-level stock levels and low-stock alerts.', 'src/modules/inventory', ['Real-time stock tracking', 'Minimum stock thresholds']) },
    { path: 'stock-adjustments', element: managerModule('Stock Adjustments', 'Record damaged, lost, or audited inventory corrections.', 'src/modules/stock-adjustments', ['Reason-coded adjustments', 'Approval audit trail']) },
    { path: 'stock-transfers', element: managerModule('Stock Transfers', 'Multi-branch stock transfer architecture.', 'src/modules/stock-transfers', ['Dispatch & receive workflow', 'Branch reconciliation']) },
    { path: 'serial-tracking', element: managerModule('Serial Numbers & IMEI', 'Track serialized units and dual-SIM IMEIs.', 'src/modules/serial-numbers', ['IMEI & serial registration', 'Lifecycle status lookup']) },
    { path: 'barcodes', element: managerModule('Barcode Management', 'Generate and print barcode labels.', 'src/modules/barcode', ['Code128/EAN generation', 'Batch label printing']) },
    { path: 'pos', element: managerModule('Point of Sale (POS)', 'Counter checkout for retail and wholesale.', 'src/modules/pos', ['Barcode & IMEI scanning', 'Cash, ZAAD, eDahab, bank, credit']) },
    { path: 'retail-sales', element: managerModule('Retail Sales', 'Individual walk-in retail transactions.', 'src/modules/retail', ['Retail pricing & receipts', 'Instant warranty activation']) },
    { path: 'wholesale-sales', element: managerModule('Wholesale Sales', 'B2B bulk orders, quotations, and credit terms.', 'src/modules/wholesale', ['Bulk pricing & discounts', 'Quotations & partial payments']) },
    { path: 'purchases', element: managerModule('Purchases Management', 'Supplier purchase orders and goods receiving.', 'src/modules/purchases', ['PO receiving into stock', 'Serial & cost intake']) },
    { path: 'suppliers', element: managerModule('Suppliers Management', 'Manage local and international suppliers.', 'src/modules/suppliers', ['Supplier directory & balances', 'Purchase history']) },
    { path: 'customers', element: managerModule('Customers Management', 'Retail & wholesale customer accounts.', 'src/modules/customers', ['Retail vs Wholesale types', 'Credit limits & balances']) },
    { path: 'invoices', element: managerModule('Invoices & Receipts', 'A4 invoices and thermal POS receipts.', 'src/modules/invoices', ['Wholesale A4 invoices', 'Thermal receipts']) },
    { path: 'payments', element: managerModule('Payments Management', 'Track full, partial, and credit payments.', 'src/modules/payments', ['Cash, ZAAD, eDahab, bank', 'Invoice allocation']) },
    { path: 'debts', element: managerModule('Debts & Credit Management', 'Monitor customer receivables and overdue balances.', 'src/modules/debts', ['Aging receivables', 'Credit limit controls']) },
    { path: 'expenses', element: managerModule('Expenses Management', 'Track shop operational expenses.', 'src/modules/expenses', ['Expense categories', 'Receipt attachments']) },
    { path: 'finance', element: managerModule('Finance Management', 'Cash flow, margins, and daily summaries.', 'src/modules/finance', ['Revenue vs COGS & expenses', 'USD / SLSH reporting']) },
    { path: 'returns', element: managerModule('Returns & Refunds', 'Process item returns and refunds.', 'src/modules/returns', ['Serial-verified returns', 'Refund & restock workflow']) },
    { path: 'warranty', element: managerModule('Warranty Management', 'Track product warranties and claims.', 'src/modules/warranties', ['IMEI/Serial lookup', 'Repair & replacement tracking']) },
    { path: 'employees', element: managerModule('Employees Management', 'Manage staff accounts and RBAC roles.', 'src/modules/employees', ['Manager / Cashier / Sales roles', 'Branch assignments']) },
    { path: 'reports', element: managerModule('Reports & Analytics', 'Sales, inventory valuation, and profit reports.', 'src/modules/reports', ['Retail vs Wholesale analytics', 'Stock valuation & margins']) },
    { path: 'notifications', element: managerModule('Notifications', 'Low-stock alerts and system notices.', 'src/modules/notifications', ['Real-time alerts', 'Unread filtering']) },
    { path: 'audit-logs', element: managerModule('Audit Logs', 'Immutable log of critical system actions.', 'src/modules/settings', ['Before/after change tracking', 'Actor & timestamp audit']) },
    { path: 'settings', element: managerModule('System Settings', 'Business profile, currencies, and branch config.', 'src/modules/settings', ['Hargeisa branding & receipts', 'Branch & currency settings']) },
  ],
};
