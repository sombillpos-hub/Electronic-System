export const ENV = {
  appName: (import.meta.env.VITE_APP_NAME as string | undefined) ?? 'Hargeisa Electronics',
  appEnv: (import.meta.env.VITE_APP_ENV as string | undefined) ?? 'development',
  defaultCurrency: (import.meta.env.VITE_DEFAULT_CURRENCY as string | undefined) ?? 'USD',
  secondaryCurrency: (import.meta.env.VITE_SECONDARY_CURRENCY as string | undefined) ?? 'SLSH',
  timezone: (import.meta.env.VITE_DEFAULT_TIMEZONE as string | undefined) ?? 'Africa/Mogadishu',
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL as string | undefined,
  supabasePublishableKey:
    (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ??
    (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined),
} as const;
