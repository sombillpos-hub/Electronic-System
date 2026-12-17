export const barcodeModule = {
  id: 'barcode',
  name: 'Barcode Management',
  queryKeys: {
    all: ['barcode'] as const,
    detail: (id: string) => ['barcode', id] as const,
  },
} as const;
