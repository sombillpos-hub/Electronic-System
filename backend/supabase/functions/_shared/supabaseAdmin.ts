// Server-only Supabase client helper for Edge Functions (Deno runtime).
// Uses SUPABASE_SERVICE_ROLE_KEY strictly inside trusted Edge Functions — never in frontend code.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';

export function createServiceRoleClient() {
  const url = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!url || !serviceRoleKey) {
    throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variable.');
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
