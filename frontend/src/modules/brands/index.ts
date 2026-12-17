export const brandsModule = {
  id: 'brands',
  name: 'Brands Management',
  queryKeys: {
    all: ['brands'] as const,
    detail: (id: string) => ['brands', id] as const,
  },
} as const;
