export type DisputeStatus = 
  | 'Not Disputed' 
  | 'Under Review' 
  | 'Resolved - Refunded' 
  | 'Resolved - Rejected';

export interface DisputeEvidence {
  id: string;
  fileName: string;
  fileSize: number; // in bytes
  fileType: string; // e.g. image/jpeg, application/pdf
  previewUrl: string; // URL.createObjectURL or base64 preview
  fileObject?: File;
}

export interface WeightDiscrepancyRecord {
  id: string; // Order ID (e.g. ORD-10948)
  dateFlagged: string; // YYYY-MM-DD
  courier: string;
  declaredWeight: number; // in kg
  declaredLength: number; // in cm
  declaredWidth: number; // in cm
  declaredHeight: number; // in cm
  chargedWeight: number; // in kg
  chargedLength: number; // in cm
  chargedWidth: number; // in cm
  chargedHeight: number; // in cm
  difference: number; // weight difference (charged - declared) in kg
  extraAmount: number; // extra cost in INR (₹)
  status: DisputeStatus;
  
  // Dispute Details (populated after raising dispute)
  disputeId?: string; // DISP-XXXXX
  disputedDate?: string;
  disputeNote?: string;
  evidence?: DisputeEvidence[];
  resolutionDate?: string;
  resolutionReason?: string;
}

export interface WeightDisputeStats {
  totalDisputes: number;
  totalAmountDisputed: number;
  totalRefunded: number;
  successRate: number; // e.g. 74%
}
