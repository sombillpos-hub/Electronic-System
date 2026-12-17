export const financeModule = {
  id: 'finance',
  name: 'Finance Management',
  queryKeys: {
    all: ['finance'] as const,
    detail: (id: string) => ['finance', id] as const,
  },
} as const;
