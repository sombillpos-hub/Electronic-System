import type { Product } from '@/modules/products/types/product.types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function ProductDetails({ product }: { product: Product | null }) {
  if (!product) {
    return (
      <Card>
        <CardContent className="py-8 text-sm text-muted-foreground">
          Product details will load from Supabase once connected.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p>SKU: {product.sku}</p>
        <p>Model: {product.model}</p>
        <p>Retail Price: ${product.retailPrice.toFixed(2)}</p>
        <p>Wholesale Price: ${product.wholesalePrice.toFixed(2)}</p>
      </CardContent>
    </Card>
  );
}
