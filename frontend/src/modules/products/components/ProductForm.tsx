import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ProductFormProps {
  mode: 'create' | 'edit';
}

export function ProductForm({ mode }: ProductFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{mode === 'create' ? 'New Product Form' : 'Edit Product Form'}</CardTitle>
        <CardDescription>
          Validated with <code>productSchema</code> (SKU, barcode, brand, model, category, retail
          &amp; wholesale pricing, serial/IMEI tracking, and warranty period).
        </CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Form controls will be wired to <code>useProductMutations</code> during the Products feature
        implementation phase.
      </CardContent>
    </Card>
  );
}
