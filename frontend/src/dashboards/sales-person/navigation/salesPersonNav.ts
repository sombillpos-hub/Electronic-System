import {
  LayoutDashboard,
  PackageSearch,
  Users,
  FileSpreadsheet,
  Building2,
  TrendingUp,
  Bell,
} from 'lucide-react';
import type { NavSection } from '@/types/navigation';

export const salesPersonNavigation: NavSection[] = [
  {
    label: 'Sales Workspace',
    items: [
      { title: 'Dashboard', path: '/sales', icon: LayoutDashboard },
      { title: 'Product Catalog', path: '/sales/catalog', icon: PackageSearch },
      { title: 'Customers', path: '/sales/customers', icon: Users },
    ],
  },
  {
    label: 'Wholesale & Orders',
    items: [
      { title: 'Quotations', path: '/sales/quotations', icon: FileSpreadsheet },
      { title: 'Wholesale Orders', path: '/sales/wholesale-orders', icon: Building2 },
      { title: 'My Sales Performance', path: '/sales/my-sales', icon: TrendingUp },
      { title: 'Notifications', path: '/sales/notifications', icon: Bell },
    ],
  },
];
