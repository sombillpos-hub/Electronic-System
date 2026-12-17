export const paymentsModule = {
  id: 'payments',
  name: 'Payments Management',
  queryKeys: {
    all: ['payments'] as const,
    detail: (id: string) => ['payments', id] as const,
  },
} as const;
