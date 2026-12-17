import { Languages, LogOut, Menu, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useUiStore } from '@/stores/uiStore';
import { useAuthStore } from '@/stores/authStore';
import { supabase, isSupabaseConfigured } from '@/services/supabase/client';
import { USER_ROLE_LABELS, type UserRole } from '@/types/roles';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { translate } from '@/i18n';

interface AppTopbarProps {
  dashboardTitle: string;
  role: UserRole;
}

export function AppTopbar({ dashboardTitle, role }: AppTopbarProps) {
  const navigate = useNavigate();
  const setMobileMenuOpen = useUiStore((s) => s.setMobileMenuOpen);
  const locale = useUiStore((s) => s.locale);
  const toggleLocale = useUiStore((s) => s.toggleLocale);
  const { profile, reset } = useAuthStore();

  async function handleSignOut() {
    if (supabase) {
      await supabase.auth.signOut();
    }
    reset();
    navigate('/login');
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-card/95 px-4 backdrop-blur lg:px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-base font-semibold leading-tight">{dashboardTitle}</h1>
          <p className="text-xs text-muted-foreground">
            {isSupabaseConfigured ? 'Connected to Supabase' : 'Architecture Preview — Configure .env.local for Supabase'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleLocale}
          aria-label="Toggle language"
          className="gap-1.5 text-xs font-semibold uppercase"
        >
          <Languages className="h-4 w-4" />
          {locale}
        </Button>
        <ThemeToggle />
        <Badge variant="outline" className="hidden sm:inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          {USER_ROLE_LABELS[role]}
        </Badge>
        {profile && (
          <div className="hidden md:block text-right">
            <p className="text-sm font-medium leading-none">{profile.fullName}</p>
            <p className="text-xs text-muted-foreground">{profile.email}</p>
          </div>
        )}
        <Button variant="outline" size="sm" onClick={handleSignOut}>
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">{translate(locale, 'app.signOut')}</span>
        </Button>
      </div>
    </header>
  );
}
