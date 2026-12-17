import { isSupabaseConfigured } from '@/services/supabase/client';

export function useManagerSummary() {
  return {
    isConnected: isSupabaseConfigured,
    supportedChannels: ['Retail', 'Wholesale'] as const,
    branchMode: 'Single Branch (Multi-Branch Ready)',
  };
}
