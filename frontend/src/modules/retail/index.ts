export const retailModule = {
  id: 'retail',
  name: 'Retail Sales',
  queryKeys: {
    all: ['retail'] as const,
    detail: (id: string) => ['retail', id] as const,
  },
} as const;
