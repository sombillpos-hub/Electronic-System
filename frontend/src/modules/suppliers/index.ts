export const suppliersModule = {
  id: 'suppliers',
  name: 'Suppliers Management',
  queryKeys: {
    all: ['suppliers'] as const,
    detail: (id: string) => ['suppliers', id] as const,
  },
} as const;
