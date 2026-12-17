export const returnsModule = {
  id: 'returns',
  name: 'Returns & Refunds',
  queryKeys: {
    all: ['returns'] as const,
    detail: (id: string) => ['returns', id] as const,
  },
} as const;
