import { requireSupabase } from '@/services/supabase/client';

export const STORAGE_BUCKETS = {
  productImages: 'product-images',
  invoicesPdfs: 'invoices-pdfs',
  expenseReceipts: 'expense-receipts',
} as const;

export function getPublicFileUrl(bucket: string, path: string): string {
  const client = requireSupabase();
  const { data } = client.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}
