export const debtsModule = {
  id: 'debts',
  name: 'Debts & Credit Management',
  queryKeys: {
    all: ['debts'] as const,
    detail: (id: string) => ['debts', id] as const,
  },
} as const;
