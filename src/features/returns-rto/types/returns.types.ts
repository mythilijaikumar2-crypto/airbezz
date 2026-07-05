export type ReturnType = 'customer_return' | 'rto';

export type ReturnStatus = 
  | 'Initiated' 
  | 'In Transit Back' 
  | 'Received' 
  | 'Inspected' 
  | 'Refunded' 
  | 'Restocked' 
  | 'Rejected';

export type InspectionCondition = 'Good' | 'Damaged' | 'Missing Parts' | 'Unopened';

export interface InspectionResult {
  condition: InspectionCondition;
  notes: string;
  photoName?: string;
  photoUrl?: string; // object URL or base64 preview
  inspectedBy: string;
  inspectedDate: string; // YYYY-MM-DD
}

export type RefundMethod = 'original_payment' | 'wallet_credit';

export type RefundStatus = 'Pending' | 'Processing' | 'Completed' | 'Failed' | 'N/A';

export interface ReturnTimelineNode {
  status: string;
  date: string;
  location: string;
  done: boolean;
}

export interface ReturnRecord {
  id: string; // Return ID (e.g. RET-98124)
  originalOrderId: string; // Order ID (e.g. ORD-90124)
  type: ReturnType;
  reason: string;
  customerName: string;
  customerComments?: string;
  courier: string;
  status: ReturnStatus;
  expectedReturnDate: string; // YYYY-MM-DD
  trackingNumber: string;
  trackingTimeline: ReturnTimelineNode[];
  value: number; // Order amount in INR (₹)
  
  // Post-receipt actions
  inspection?: InspectionResult;
  refundMethod?: RefundMethod;
  refundStatus?: RefundStatus;
  refundAmount?: number;
  rejectionReason?: string;
  restockedDate?: string;
}

export interface ReturnsStats {
  totalReturnsThisMonth: number;
  rtoRate: number; // percentage
  customerReturnRate: number; // percentage
  totalRefunded: number; // in INR (₹)
}

export interface RTOTrendPoint {
  month: string; // e.g. 'Jan'
  rtoRate: number; // percentage
}
