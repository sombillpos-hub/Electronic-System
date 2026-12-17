export const expensesModule = {
  id: 'expenses',
  name: 'Expenses Management',
  queryKeys: {
    all: ['expenses'] as const,
    detail: (id: string) => ['expenses', id] as const,
  },
} as const;
