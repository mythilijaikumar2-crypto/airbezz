export type InvoiceStatus = 'Paid' | 'Unpaid' | 'Overdue';

export interface InvoiceLineItem {
  description: string;
  hsnCode: string;
  amount: number; // taxable value
  gstRate: number; // e.g. 18
  gstAmount: number;
  total: number;
}

export interface GSTBreakdown {
  cgst: number;
  sgst: number;
  igst: number;
}

export interface Invoice {
  id: string; // e.g. INV-2026-004
  billingPeriod: string; // e.g. "1-15 Jun 2026"
  amount: number; // Subtotal / Taxable amount
  gstAmount: number;
  total: number; // Taxable + GST
  status: InvoiceStatus;
  dueDate: string; // YYYY-MM-DD
  invoiceDate: string; // YYYY-MM-DD
  lineItems: InvoiceLineItem[];
  gstBreakdown: GSTBreakdown;
  consigneeState: string; // State of business (e.g. 'Maharashtra', 'Karnataka')
}

export interface GSTSummary {
  totalTaxableValue: number;
  totalGstPaid: number;
  cgst: number;
  sgst: number;
  igst: number;
  currency: string;
}

export interface GSTBreakdownPoint {
  name: string; // e.g. 'CGST', 'SGST', 'IGST'
  value: number; // amount
}
