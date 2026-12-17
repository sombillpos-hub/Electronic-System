export const purchasesModule = {
  id: 'purchases',
  name: 'Purchases Management',
  queryKeys: {
    all: ['purchases'] as const,
    detail: (id: string) => ['purchases', id] as const,
  },
} as const;
