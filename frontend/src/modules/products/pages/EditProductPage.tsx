import { useParams } from 'react-router-dom';
import { PageHeader } from '@/components/shared/PageHeader';
import { ProductForm } from '@/modules/products/components/ProductForm';

export function EditProductPage() {
  const { id } = useParams();
  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Product"
        description={`Update product record ${id ?? ''}.`}
      />
      <ProductForm mode="edit" />
    </div>
  );
}
