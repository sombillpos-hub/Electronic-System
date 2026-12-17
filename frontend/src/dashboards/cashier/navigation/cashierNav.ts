import {
  LayoutDashboard,
  ShoppingCart,
  Store,
  CreditCard,
  FileText,
  Users,
  RotateCcw,
  ScanBarcode,
  Bell,
  Wrench,
  RefreshCw,
} from 'lucide-react';
import type { NavSection } from '@/types/navigation';

export const cashierNavigation: NavSection[] = [
  {
    label: 'Counter Operations',
    items: [
      { title: 'Dashboard', path: '/cashier', icon: LayoutDashboard },
      { title: 'Point of Sale (POS)', path: '/cashier/pos', icon: ShoppingCart },
      { title: 'Sales Transactions', path: '/cashier/sales', icon: Store },
      { title: 'Payments', path: '/cashier/payments', icon: CreditCard },
      { title: 'Invoices & Receipts', path: '/cashier/receipts', icon: FileText },
    ],
  },
  {
    label: 'Customer & Verification',
    items: [
      { title: 'Customers', path: '/cashier/customers', icon: Users },
      { title: 'Serial / IMEI Lookup', path: '/cashier/serial-lookup', icon: ScanBarcode },
      { title: 'Repair Intake', path: '/cashier/repairs', icon: Wrench },
      { title: 'Trade-In Intake', path: '/cashier/trade-ins', icon: RefreshCw },
      { title: 'Returns & Refunds', path: '/cashier/returns', icon: RotateCcw },
      { title: 'Notifications', path: '/cashier/notifications', icon: Bell },
    ],
  },
];
