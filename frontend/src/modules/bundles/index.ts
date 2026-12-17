export const bundlesModule = {
  id: 'bundles',
  name: 'Product Bundles & Kits',
  queryKeys: {
    all: ['bundles'] as const,
    detail: (id: string) => ['bundles', id] as const,
  },
} as const;
