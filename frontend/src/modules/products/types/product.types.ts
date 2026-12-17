import type { ProductStatus } from '@/types/common';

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
