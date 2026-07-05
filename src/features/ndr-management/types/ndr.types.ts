export type NDRReason =
  | 'Customer not available'
  | 'Address incorrect'
  | 'Refused to accept'
  | 'Pincode unserviceable'
  | 'Delivery delayed';

export type NDRStatus = 
  | 'Action Required' 
  | 'Re-attempt Scheduled' 
  | 'RTO Initiated' 
  | 'Resolved';

export interface ContactLogEntry {
  id: string;
  timestamp: string; // ISO date-time string
  channel: 'Call' | 'SMS' | 'WhatsApp';
  outcome: string;
  loggedBy: string;
}

export interface NDRRecord {
  id: string; // Order ID or Shipment ID
  customerName: string;
  customerPhone: string;
  pincode: string;
  courier: string;
  reason: NDRReason;
  attemptCount: number;
  lastAttemptDate: string; // YYYY-MM-DD
  createdDate: string; // YYYY-MM-DD (older than 3 days triggers priority flag)
  status: NDRStatus;
  contactLogs: ContactLogEntry[];
  preferredDate?: string;
  updatedAddress?: string;
  courierNote?: string;
}

export interface NDROverviewStats {
  activeNdrs: number;
  resolvedThisWeek: number;
  reattemptSuccessRate: number; // percentage, e.g. 68
  avgResolutionTime: string; // e.g. "1.4 days"
}
