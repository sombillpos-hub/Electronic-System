export const wholesaleModule = {
  id: 'wholesale',
  name: 'Wholesale Sales',
  queryKeys: {
    all: ['wholesale'] as const,
    detail: (id: string) => ['wholesale', id] as const,
  },
} as const;
