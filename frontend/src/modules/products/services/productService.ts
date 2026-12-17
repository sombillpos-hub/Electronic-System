import { requireSupabase } from '@/services/supabase/client';
import type { Product, ProductFiltersState } from '@/modules/products/types/product.types';
import type { ProductFormValues } from '@/modules/products/schemas/product.schema';

export const productsQueryKeys = {
  all: ['products'] as const,
  list: (filters?: ProductFiltersState) => ['products', 'list', filters] as const,
  detail: (id: string) => ['products', 'detail', id] as const,
};

export const productService = {
  async list(filters?: ProductFiltersState): Promise<Product[]> {
    void filters;
    requireSupabase();
    return [];
  },

  async getById(id: string): Promise<Product | null> {
    void id;
    requireSupabase();
    return null;
  },

  async create(payload: ProductFormValues): Promise<Product> {
    void payload;
    requireSupabase();
    throw new Error('Product creation mutation will be implemented in the Products feature phase.');
  },

  async update(id: string, payload: Partial<ProductFormValues>): Promise<Product> {
    void id;
    void payload;
    requireSupabase();
    throw new Error('Product update mutation will be implemented in the Products feature phase.');
  },
};
