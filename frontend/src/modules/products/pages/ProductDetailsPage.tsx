import { useParams } from 'react-router-dom';
import { PageHeader } from '@/components/shared/PageHeader';
import { ProductDetails } from '@/modules/products/components/ProductDetails';
import { useProduct } from '@/modules/products/hooks/useProducts';

export function ProductDetailsPage() {
  const { id } = useParams();
  const { data: product = null } = useProduct(id);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Details"
        description={`Specifications, pricing, stock, and serial tracking for ${id ?? ''}.`}
      />
      <ProductDetails product={product} />
    </div>
  );
}
