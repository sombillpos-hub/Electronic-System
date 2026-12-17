export const reportsModule = {
  id: 'reports',
  name: 'Reports & Analytics',
  queryKeys: {
    all: ['reports'] as const,
    detail: (id: string) => ['reports', id] as const,
  },
} as const;
