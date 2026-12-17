import { isSupabaseConfigured } from '@/services/supabase/client';

export function useSalesPersonWorkspace() {
  return {
    isConnected: isSupabaseConfigured,
    focusAreas: ['Product Catalog', 'Quotations', 'Wholesale Orders', 'Personal Sales'] as const,
  };
}
