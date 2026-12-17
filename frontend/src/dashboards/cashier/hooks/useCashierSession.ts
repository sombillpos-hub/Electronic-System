import { isSupabaseConfigured } from '@/services/supabase/client';

export function useCashierSession() {
  return {
    isConnected: isSupabaseConfigured,
    supportedPaymentMethods: ['Cash', 'ZAAD', 'eDahab', 'Bank Transfer', 'Credit'] as const,
  };
}
