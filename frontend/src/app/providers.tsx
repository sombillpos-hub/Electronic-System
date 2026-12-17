import { useEffect, type ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { queryClient } from '@/app/queryClient';
import { supabase, isSupabaseConfigured } from '@/services/supabase/client';
import { fetchUserProfile } from '@/services/supabase/auth';
import { useAuthStore } from '@/stores/authStore';
import { useThemeStore } from '@/stores/themeStore';
import { ErrorBoundary } from '@/components/security/ErrorBoundary';

export function AppProviders({ children }: { children: ReactNode }) {
  const { setSession, setProfile, setLoading, setInitialized, reset } = useAuthStore();
  const initTheme = useThemeStore((s) => s.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      setInitialized(true);
      return;
    }

    let active = true;

    async function syncSession() {
      if (!supabase) return;
      const { data } = await supabase.auth.getSession();
      if (!active) return;

      setSession(data.session);
      if (data.session?.user) {
        const profile = await fetchUserProfile(data.session.user.id);
        if (active) setProfile(profile);
      } else {
        setProfile(null);
      }
      setLoading(false);
      setInitialized(true);
    }

    void syncSession();

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      if (!session) {
        reset();
        return;
      }
      setSession(session);
      void fetchUserProfile(session.user.id).then((profile) => {
        if (active) {
          setProfile(profile);
          setLoading(false);
          setInitialized(true);
        }
      });
    });

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, [setSession, setProfile, setLoading, setInitialized, reset]);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        {children}
        <Toaster position="top-right" richColors closeButton />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
