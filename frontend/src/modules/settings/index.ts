export const settingsModule = {
  id: 'settings',
  name: 'System Settings',
  queryKeys: {
    all: ['settings'] as const,
    detail: (id: string) => ['settings', id] as const,
  },
} as const;
