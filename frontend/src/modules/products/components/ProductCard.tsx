import type { Product } from '@/modules/products/types/product.types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-sm">{product.name}</CardTitle>
          <Badge variant="outline">{product.status}</Badge>
        </div>
        <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
      </CardHeader>
      <CardContent className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Retail: ${product.retailPrice.toFixed(2)}</span>
        <span>Wholesale: ${product.wholesalePrice.toFixed(2)}</span>
      </CardContent>
    </Card>
  );
}
