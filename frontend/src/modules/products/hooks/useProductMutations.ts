import { useMutation, useQueryClient } from '@tanstack/react-query';
import { productService, productsQueryKeys } from '@/modules/products/services/productService';
import type { ProductFormValues } from '@/modules/products/schemas/product.schema';

export function useProductMutations() {
  const queryClient = useQueryClient();

  const createProduct = useMutation({
    mutationFn: (values: ProductFormValues) => productService.create(values),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: productsQueryKeys.all });
    },
  });

  const updateProduct = useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<ProductFormValues> }) =>
      productService.update(id, values),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: productsQueryKeys.all });
      void queryClient.invalidateQueries({ queryKey: productsQueryKeys.detail(variables.id) });
    },
  });

  return { createProduct, updateProduct };
}
