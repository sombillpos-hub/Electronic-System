export const installmentsModule = {
  id: 'installments',
  name: 'Installment Plans & Guarantors',
  queryKeys: {
    all: ['installments'] as const,
    detail: (id: string) => ['installments', id] as const,
  },
} as const;
