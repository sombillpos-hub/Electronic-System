export const notificationsModule = {
  id: 'notifications',
  name: 'Notifications',
  queryKeys: {
    all: ['notifications'] as const,
    detail: (id: string) => ['notifications', id] as const,
  },
} as const;
