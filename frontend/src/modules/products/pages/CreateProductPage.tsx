import { PageHeader } from '@/components/shared/PageHeader';
import { ProductForm } from '@/modules/products/components/ProductForm';

export function CreateProductPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Product"
        description="Register a new electronic product for retail and wholesale inventory."
      />
      <ProductForm mode="create" />
    </div>
  );
}
