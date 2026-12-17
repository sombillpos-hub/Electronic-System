import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { ProductFilters } from '@/modules/products/components/ProductFilters';
import { ProductTable } from '@/modules/products/components/ProductTable';
import { useProducts } from '@/modules/products/hooks/useProducts';
import type { ProductFiltersState } from '@/modules/products/types/product.types';

export function ProductsPage() {
  const [filters, setFilters] = useState<ProductFiltersState>({});
  const { data: products = [] } = useProducts(filters);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products Management"
        description="Manage all electronics SKUs, barcodes, retail & wholesale tiers, serial/IMEI tracking, and warranties."
        actions={
          <Button asChild size="sm">
            <Link to="/manager/products/new">
              <Plus className="h-4 w-4" />
              Add Product
            </Link>
          </Button>
        }
      />
      <ProductFilters filters={filters} onChange={setFilters} />
      <ProductTable products={products} />
    </div>
  );
}
