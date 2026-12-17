export const invoicesModule = {
  id: 'invoices',
  name: 'Invoices & Receipts',
  queryKeys: {
    all: ['invoices'] as const,
    detail: (id: string) => ['invoices', id] as const,
  },
} as const;
