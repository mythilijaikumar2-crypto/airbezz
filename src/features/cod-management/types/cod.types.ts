export type RemittanceStatus = 'Paid' | 'Pending' | 'Partial' | 'Delayed';

export interface ShipmentCODDetail {
  shipmentId: string;
  orderId: string;
  customerName: string;
  expectedAmount: number;
  collectedAmount: number;
  surcharge: number;
  netPayable: number;
  isDiscrepancy: boolean;
  status: 'Reconciled' | 'Pending Collection' | 'Discrepancy';
}

export interface RemittanceRecord {
  id: string;
  date: string;
  courier: string;
  shipmentsCount: number;
  expectedAmount: number;
  receivedAmount: number;
  status: RemittanceStatus;
  referenceNumber: string; // UTR or Reference number (N/A if pending/delayed)
  shipments: ShipmentCODDetail[];
}

export interface CODWalletOverview {
  totalCollected: number;
  pendingRemittance: number;
  lastRemittanceAmount: number;
  lastRemittanceDate: string;
  nextExpectedRemittanceDate: string; // ISO string representing when next payout is due
}
