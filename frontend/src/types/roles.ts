export type UserRole = 'manager' | 'cashier' | 'sales_person';

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  manager: 'Manager',
  cashier: 'Cashier',
  sales_person: 'Sales Person',
};

export const ROLE_HOME_ROUTES: Record<UserRole, string> = {
  manager: '/manager',
  cashier: '/cashier',
  sales_person: '/sales',
};

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  role: UserRole;
  branchId: string | null;
  isActive: boolean;
  avatarUrl: string | null;
}
