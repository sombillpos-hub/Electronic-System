import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Cpu, AlertCircle, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { loginSchema, signInWithPassword, fetchUserProfile, type LoginInput } from '@/services/supabase/auth';
import { isSupabaseConfigured } from '@/services/supabase/client';
import { ROLE_HOME_ROUTES } from '@/types/roles';
import { APP_CONFIG } from '@/constants/app';

export function LoginPage() {
  const navigate = useNavigate();
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(values: LoginInput) {
    setAuthError(null);
    if (!isSupabaseConfigured) {
      setAuthError('Supabase credentials are not configured in frontend/.env.local yet.');
      return;
    }

    const { data, error } = await signInWithPassword(values);
    if (error || !data.user) {
      setAuthError(error?.message ?? 'Unable to sign in.');
      return;
    }

    const profile = await fetchUserProfile(data.user.id);
    if (!profile) {
      setAuthError('User profile not found. Contact your Manager.');
      return;
    }

    navigate(ROLE_HOME_ROUTES[profile.role], { replace: true });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow">
            <Cpu className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{APP_CONFIG.name}</h1>
          <p className="text-sm text-muted-foreground">
            Retail &amp; Wholesale Electronics Management — {APP_CONFIG.location}
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Staff Sign In</CardTitle>
            <CardDescription>
              Authenticate with your Supabase staff account to access your role dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {authError && (
              <div className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">Work Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="staff@hargeisa-electronics.com"
                  {...register('email')}
                />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" {...register('password')} />
                {errors.password && (
                  <p className="text-xs text-destructive">{errors.password.message}</p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            {!isSupabaseConfigured && (
              <>
                <Separator />
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-muted-foreground">
                    Architecture Setup Mode (Supabase env not set): inspect role dashboard shells
                  </p>
                  <div className="grid gap-2">
                    <Button asChild variant="outline" size="sm" className="justify-between">
                      <Link to="/manager">
                        Manager Dashboard
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="justify-between">
                      <Link to="/cashier">
                        Cashier Dashboard
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="justify-between">
                      <Link to="/sales">
                        Sales Person Dashboard
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
