export const serialNumbersModule = {
  id: 'serial-numbers',
  name: 'Serial Numbers & IMEI Tracking',
  queryKeys: {
    all: ['serial-numbers'] as const,
    detail: (id: string) => ['serial-numbers', id] as const,
  },
} as const;
