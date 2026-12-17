import {
  LayoutDashboard,
  Package,
  FolderTree,
  Tags,
  Warehouse,
  ArrowLeftRight,
  SlidersHorizontal,
  ShoppingCart,
  Store,
  Building2,
  Truck,
  Users,
  FileText,
  CreditCard,
  Receipt,
  Wallet,
  Scale,
  RotateCcw,
  ShieldCheck,
  ScanBarcode,
  QrCode,
  UserCog,
  BarChart3,
  Bell,
  Settings,
  ScrollText,
} from 'lucide-react';
import type { NavSection } from '@/types/navigation';

export const managerNavigation: NavSection[] = [
  {
    label: 'Overview',
    items: [
      { title: 'Dashboard', path: '/manager', icon: LayoutDashboard },
      { title: 'Reports & Analytics', path: '/manager/reports', icon: BarChart3 },
      { title: 'Notifications', path: '/manager/notifications', icon: Bell },
    ],
  },
  {
    label: 'Catalog & Inventory',
    items: [
      { title: 'Products', path: '/manager/products', icon: Package },
      { title: 'Categories', path: '/manager/categories', icon: FolderTree },
      { title: 'Brands', path: '/manager/brands', icon: Tags },
      { title: 'Inventory', path: '/manager/inventory', icon: Warehouse },
      { title: 'Stock Adjustments', path: '/manager/stock-adjustments', icon: SlidersHorizontal },
      { title: 'Stock Transfers', path: '/manager/stock-transfers', icon: ArrowLeftRight },
      { title: 'Serial & IMEI', path: '/manager/serial-tracking', icon: ScanBarcode },
      { title: 'Barcodes', path: '/manager/barcodes', icon: QrCode },
    ],
  },
  {
    label: 'Sales & Procurement',
    items: [
      { title: 'Point of Sale (POS)', path: '/manager/pos', icon: ShoppingCart },
      { title: 'Retail Sales', path: '/manager/retail-sales', icon: Store },
      { title: 'Wholesale Sales', path: '/manager/wholesale-sales', icon: Building2 },
      { title: 'Purchases', path: '/manager/purchases', icon: Truck },
      { title: 'Suppliers', path: '/manager/suppliers', icon: Building2 },
      { title: 'Customers', path: '/manager/customers', icon: Users },
      { title: 'Returns & Refunds', path: '/manager/returns', icon: RotateCcw },
      { title: 'Warranty', path: '/manager/warranty', icon: ShieldCheck },
    ],
  },
  {
    label: 'Finance & Billing',
    items: [
      { title: 'Invoices & Receipts', path: '/manager/invoices', icon: FileText },
      { title: 'Payments', path: '/manager/payments', icon: CreditCard },
      { title: 'Debts & Credit', path: '/manager/debts', icon: Scale },
      { title: 'Expenses', path: '/manager/expenses', icon: Receipt },
      { title: 'Finance', path: '/manager/finance', icon: Wallet },
    ],
  },
  {
    label: 'Administration',
    items: [
      { title: 'Employees', path: '/manager/employees', icon: UserCog },
      { title: 'Audit Logs', path: '/manager/audit-logs', icon: ScrollText },
      { title: 'System Settings', path: '/manager/settings', icon: Settings },
    ],
  },
];
