// Server-side JWT & Role Authorization guard for Supabase Edge Functions.
// Always validates the caller's JWT with Supabase Auth and reads role from public.profiles
// (never trusts user-editable user_metadata claims).

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';
import { createServiceRoleClient } from './supabaseAdmin.ts';

export type StaffRole = 'manager' | 'cashier' | 'sales_person';

export interface AuthenticatedStaff {
  userId: string;
  role: StaffRole;
  branchId: string | null;
}

export async function requireStaffRole(
  req: Request,
  allowedRoles: StaffRole[],
): Promise<AuthenticatedStaff> {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    throw new Response(JSON.stringify({ error: 'Missing Authorization header' }), { status: 401 });
  }

  const url = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  if (!url || !anonKey) {
    throw new Response(JSON.stringify({ error: 'Server auth configuration error' }), { status: 500 });
  }

  const userClient = createClient(url, anonKey, {
    global: { headers: { Authorization: authHeader } },
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: userData, error: userError } = await userClient.auth.getUser();
  if (userError || !userData.user) {
    throw new Response(JSON.stringify({ error: 'Invalid or expired token' }), { status: 401 });
  }

  const admin = createServiceRoleClient();
  const { data: profile, error: profileError } = await admin
    .from('profiles')
    .select('id, role, branch_id, is_active')
    .eq('id', userData.user.id)
    .single();

  if (profileError || !profile || !profile.is_active) {
    throw new Response(JSON.stringify({ error: 'Inactive or missing staff profile' }), { status: 403 });
  }

  if (!allowedRoles.includes(profile.role as StaffRole)) {
    throw new Response(JSON.stringify({ error: 'Insufficient role permissions' }), { status: 403 });
  }

  return {
    userId: profile.id,
    role: profile.role as StaffRole,
    branchId: profile.branch_id,
  };
}
