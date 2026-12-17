import { z } from 'zod';
import { requireSupabase } from '@/services/supabase/client';
import type { UserProfile } from '@/types/roles';

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export async function signInWithPassword(input: LoginInput) {
  const client = requireSupabase();
  return client.auth.signInWithPassword(input);
}

export async function signOut() {
  const client = requireSupabase();
  return client.auth.signOut();
}

export async function fetchUserProfile(userId: string): Promise<UserProfile | null> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('profiles')
    .select('id, email, full_name, phone, role, branch_id, is_active, avatar_url')
    .eq('id', userId)
    .single();

  if (error || !data) return null;

  return {
    id: data.id,
    email: data.email,
    fullName: data.full_name,
    phone: data.phone,
    role: data.role,
    branchId: data.branch_id,
    isActive: data.is_active,
    avatarUrl: data.avatar_url,
  };
}
