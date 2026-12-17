import type { ProductStatus } from '@/types/common';

export type ProductCondition =
  | 'brand_new'
  | 'open_box'
  | 'refurbished'
  | 'used_grade_a'
  | 'used_grade_b';

export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode: string | null;
  brandId: string;
  model: string;
  categoryId: string;
  subcategoryId: string | null;
  description: string | null;
  condition: ProductCondition;
  specs: Record<string, string | number | boolean>;
  images: string[];
  purchasePrice: number;
  retailPrice: number;
  wholesalePrice: number;
  stockQuantity: number;
  minStockLevel: number;
  tracksSerialOrImei: boolean;
  warrantyPeriodMonths: number;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFiltersState {
  search?: string;
  categoryId?: string;
  brandId?: string;
  status?: ProductStatus;
}
