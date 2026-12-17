import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { isSupabaseConfigured } from '@/services/supabase/client';
import { LoadingScreen } from '@/components/shared/LoadingScreen';
import type { UserRole } from '@/types/roles';

interface RoleGuardProps {
  allowedRoles: UserRole[];
}

export function RoleGuard({ allowedRoles }: RoleGuardProps) {
  const location = useLocation();
  const { session, profile, isLoading, isInitialized } = useAuthStore();

  if (!isSupabaseConfigured) {
    return <Outlet />;
  }

  if (!isInitialized || isLoading) {
    return <LoadingScreen message="Verifying session and permissions..." />;
  }

  if (!session || !profile) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!profile.isActive || !allowedRoles.includes(profile.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
