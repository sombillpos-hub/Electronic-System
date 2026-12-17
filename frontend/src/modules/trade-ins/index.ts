export type TradeInStatus = 'inspected' | 'accepted' | 'applied_to_sale' | 'rejected';

export const tradeInsModule = {
  id: 'trade-ins',
  name: 'Device Trade-In & Buy-Back',
  queryKeys: {
    all: ['trade-ins'] as const,
    detail: (id: string) => ['trade-ins', id] as const,
  },
} as const;
