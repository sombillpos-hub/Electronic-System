import { z } from 'zod';
import type { CustomerType } from '@/types/common';

export const customerSchema = z.object({
  fullName: z.string().min(2),
  companyName: z.string().optional().nullable(),
  customerType: z.enum(['retail', 'wholesale']),
  phone: z.string().min(6),
  email: z.string().email().optional().nullable(),
  address: z.string().optional().nullable(),
  creditLimit: z.number().nonnegative().default(0),
});

export interface Customer {
  id: string;
  fullName: string;
  companyName: string | null;
  customerType: CustomerType;
  phone: string;
  email: string | null;
  address: string | null;
  creditLimit: number;
  currentBalance: number;
  createdAt: string;
}

export const customersQueryKeys = {
  all: ['customers'] as const,
  byType: (type: CustomerType) => ['customers', type] as const,
};
