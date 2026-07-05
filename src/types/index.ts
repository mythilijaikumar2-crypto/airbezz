export interface User {
  id: string;
  name: string;
  email: string;
  companyName: string;
  kycStatus: 'NOT_STARTED' | 'PENDING' | 'APPROVED' | 'REJECTED';
  role: 'ADMIN' | 'USER';
  walletBalance: number;
}

export interface Shipment {
  id: string;
  date: string;
  origin: string;
  dest: string;
  carrier: string;
  mode: 'Air' | 'Ocean' | 'Ground';
  cost: string;
  status: string;
  variant: 'default' | 'success' | 'warning' | 'error' | 'info' | 'purple' | 'cyan';
}

export interface Quote {
  carrier: string;
  type: 'Air' | 'Ocean' | 'Express';
  transitDays: string;
  baseRate: number;
  dutiesAndTaxes: number;
  fuelSurcharge: number;
  totalCost: number;
  badge: string;
  badgeVariant: 'default' | 'success' | 'warning' | 'error' | 'info' | 'purple' | 'cyan';
  isInsured: boolean;
}

export interface StoreOrder {
  id: string;
  source: 'Shopify' | 'Amazon' | 'WooCommerce';
  customer: string;
  date: string;
  items: string;
  total: string;
  syncStatus: 'Pending' | 'Synced' | 'Error';
}

export interface Transaction {
  id: string;
  date: string;
  desc: string;
  type: 'Credit' | 'Debit';
  amount: string;
  status: 'Settled' | 'Pending';
}

export interface ComplianceDoc {
  id: string;
  name: string;
  type: string;
  shipmentId: string;
  complianceStatus: 'Approved' | 'Pending Review' | 'Required';
  lastUpdated: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  status: 'Open' | 'Resolved';
  lastUpdated: string;
}
