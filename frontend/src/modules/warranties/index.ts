export const warrantiesModule = {
  id: 'warranties',
  name: 'Warranties Management',
  queryKeys: {
    all: ['warranties'] as const,
    detail: (id: string) => ['warranties', id] as const,
  },
} as const;
