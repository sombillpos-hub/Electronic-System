export type SaleChannel = 'retail' | 'wholesale';
export type CustomerType = 'retail' | 'wholesale';
export type ProductStatus = 'active' | 'inactive' | 'discontinued' | 'out_of_stock';
export type PaymentStatus = 'unpaid' | 'partial' | 'paid' | 'refunded';
export type PaymentMethod = 'cash' | 'zaad' | 'edahab' | 'bank_transfer' | 'credit';

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
