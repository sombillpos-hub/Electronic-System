export const stockAdjustmentsModule = {
  id: 'stock-adjustments',
  name: 'Stock Adjustments',
  queryKeys: {
    all: ['stock-adjustments'] as const,
    detail: (id: string) => ['stock-adjustments', id] as const,
  },
} as const;
