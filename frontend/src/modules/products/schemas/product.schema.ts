import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(2, 'Product name is required'),
  sku: z.string().min(2, 'SKU is required'),
  barcode: z.string().optional().nullable(),
  brandId: z.string().uuid('Select a brand'),
  model: z.string().min(1, 'Model is required'),
  categoryId: z.string().uuid('Select a category'),
  subcategoryId: z.string().uuid().optional().nullable(),
  description: z.string().optional().nullable(),
  condition: z
    .enum(['brand_new', 'open_box', 'refurbished', 'used_grade_a', 'used_grade_b'])
    .default('brand_new'),
  specs: z.record(z.union([z.string(), z.number(), z.boolean()])).default({}),
  images: z.array(z.string().url()).default([]),
  purchasePrice: z.number().nonnegative(),
  retailPrice: z.number().nonnegative(),
  wholesalePrice: z.number().nonnegative(),
  stockQuantity: z.number().int().nonnegative(),
  minStockLevel: z.number().int().nonnegative(),
  tracksSerialOrImei: z.boolean().default(false),
  warrantyPeriodMonths: z.number().int().nonnegative().default(0),
  status: z.enum(['active', 'inactive', 'discontinued', 'out_of_stock']).default('active'),
});

export type ProductFormValues = z.infer<typeof productSchema>;
