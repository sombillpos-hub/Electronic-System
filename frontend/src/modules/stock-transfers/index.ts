export const stockTransfersModule = {
  id: 'stock-transfers',
  name: 'Stock Transfers',
  queryKeys: {
    all: ['stock-transfers'] as const,
    detail: (id: string) => ['stock-transfers', id] as const,
  },
} as const;
