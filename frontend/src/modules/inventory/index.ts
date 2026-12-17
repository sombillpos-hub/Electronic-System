export type StockAdjustmentReason =
  | 'damaged'
  | 'lost'
  | 'audit_correction'
  | 'opening_balance'
  | 'return_restock';

export type StockTransferStatus = 'draft' | 'in_transit' | 'received' | 'cancelled';

export interface StockTransfer {
  id: string;
  referenceCode: string;
  fromBranchId: string;
  toBranchId: string;
  status: StockTransferStatus;
  requestedBy: string;
  approvedBy: string | null;
  createdAt: string;
}

export const inventoryQueryKeys = {
  levels: (branchId?: string) => ['inventory', 'levels', branchId] as const,
  adjustments: ['inventory', 'adjustments'] as const,
  transfers: ['inventory', 'transfers'] as const,
};
