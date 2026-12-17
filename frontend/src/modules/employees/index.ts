export const employeesModule = {
  id: 'employees',
  name: 'Employees Management',
  queryKeys: {
    all: ['employees'] as const,
    detail: (id: string) => ['employees', id] as const,
  },
} as const;
