import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { AppSidebar } from '@/components/shared/AppSidebar';
import { AppTopbar } from '@/components/shared/AppTopbar';
import type { NavSection } from '@/types/navigation';
import type { UserRole } from '@/types/roles';

interface DashboardShellProps {
  role: UserRole;
  roleLabel: string;
  dashboardTitle: string;
  accentClassName?: string;
  sections: NavSection[];
  children: ReactNode;
}

export function DashboardShell({
  role,
  roleLabel,
  dashboardTitle,
  accentClassName,
  sections,
  children,
}: DashboardShellProps) {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar
        roleLabel={roleLabel}
        accentClassName={accentClassName}
        sections={sections}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopbar dashboardTitle={dashboardTitle} role={role} />
        <motion.main
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="flex-1 p-4 lg:p-6"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
