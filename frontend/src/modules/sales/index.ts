import { z } from 'zod';
import type { PaymentMethod, PaymentStatus, SaleChannel } from '@/types/common';

export const saleItemSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().positive(),
  unitPrice: z.number().nonnegative(),
  discountAmount: z.number().nonnegative().default(0),
  serialNumbers: z.array(z.string()).default([]),
});

export const createSaleSchema = z.object({
  channel: z.enum(['retail', 'wholesale']),
  branchId: z.string().uuid(),
  customerId: z.string().uuid().optional().nullable(),
  items: z.array(saleItemSchema).min(1),
  discountAmount: z.number().nonnegative().default(0),
  paidAmount: z.number().nonnegative().default(0),
  paymentMethod: z.enum(['cash', 'zaad', 'edahab', 'bank_transfer', 'credit']),
  notes: z.string().optional().nullable(),
});

export type CreateSaleInput = z.infer<typeof createSaleSchema>;

export interface SaleSummary {
  id: string;
  invoiceNumber: string;
  channel: SaleChannel;
  customerId: string | null;
  totalAmount: number;
  paidAmount: number;
  balanceDue: number;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  createdAt: string;
}

export const salesQueryKeys = {
  all: ['sales'] as const,
  retail: ['sales', 'retail'] as const,
  wholesale: ['sales', 'wholesale'] as const,
  quotations: ['sales', 'quotations'] as const,
};
