export type RepairStatus =
  | 'received'
  | 'diagnosing'
  | 'waiting_parts'
  | 'repairing'
  | 'ready'
  | 'delivered'
  | 'cancelled';

export const repairsModule = {
  id: 'repairs',
  name: 'Repair & Service Workshop',
  queryKeys: {
    all: ['repairs'] as const,
    detail: (id: string) => ['repairs', id] as const,
  },
} as const;
