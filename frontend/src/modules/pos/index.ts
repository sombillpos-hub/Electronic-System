export const posModule = {
  id: 'pos',
  name: 'Point of Sale (POS)',
  queryKeys: {
    all: ['pos'] as const,
    detail: (id: string) => ['pos', id] as const,
  },
} as const;
