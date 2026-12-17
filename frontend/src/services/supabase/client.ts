import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { ENV } from '@/config/env';
import type { Database } from '@/types/database';

export const isSupabaseConfigured = Boolean(
  ENV.supabaseUrl &&
    ENV.supabasePublishableKey &&
    !ENV.supabaseUrl.includes('your-project-ref') &&
    !ENV.supabasePublishableKey.includes('your-supabase-'),
);

/**
 * Shared frontend Supabase client.
 * Uses only the public publishable/anon key — never service_role.
 */
export const supabase: SupabaseClient<Database> | null = isSupabaseConfigured
  ? createClient<Database>(ENV.supabaseUrl!, ENV.supabasePublishableKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export function requireSupabase(): SupabaseClient<Database> {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured. Copy frontend/.env.example to frontend/.env.local and set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.',
    );
  }
  return supabase;
}
