import { Input } from '@/components/ui/input';
import type { ProductFiltersState } from '@/modules/products/types/product.types';

interface ProductFiltersProps {
  filters: ProductFiltersState;
  onChange: (next: ProductFiltersState) => void;
}

export function ProductFilters({ filters, onChange }: ProductFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Input
        placeholder="Search by product name, SKU, barcode, or model..."
        value={filters.search ?? ''}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        className="max-w-sm"
      />
    </div>
  );
}
