import { createBrowserRouter, Navigate } from 'react-router-dom';
import { RoleGuard } from '@/components/navigation/RoleGuard';
import { managerRoutes } from '@/dashboards/manager/routes';
import { cashierRoutes } from '@/dashboards/cashier/routes';
import { salesPersonRoutes } from '@/dashboards/sales-person/routes';
import { LoginPage } from '@/pages/LoginPage';
import { UnauthorizedPage } from '@/pages/UnauthorizedPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/unauthorized', element: <UnauthorizedPage /> },
  {
    element: <RoleGuard allowedRoles={['manager']} />,
    children: [managerRoutes],
  },
  {
    element: <RoleGuard allowedRoles={['cashier']} />,
    children: [cashierRoutes],
  },
  {
    element: <RoleGuard allowedRoles={['sales_person']} />,
    children: [salesPersonRoutes],
  },
  { path: '*', element: <NotFoundPage /> },
]);
