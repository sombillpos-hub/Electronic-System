import { useQuery } from '@tanstack/react-query';
import { isSupabaseConfigured } from '@/services/supabase/client';
import { productService, productsQueryKeys } from '@/modules/products/services/productService';
import type { ProductFiltersState } from '@/modules/products/types/product.types';

export function useProducts(filters?: ProductFiltersState) {
  return useQuery({
    queryKey: productsQueryKeys.list(filters),
    queryFn: () => productService.list(filters),
    enabled: isSupabaseConfigured,
  });
}

export function useProduct(id?: string) {
  return useQuery({
    queryKey: productsQueryKeys.detail(id ?? ''),
    queryFn: () => productService.getById(id!),
    enabled: Boolean(id) && isSupabaseConfigured,
  });
}
