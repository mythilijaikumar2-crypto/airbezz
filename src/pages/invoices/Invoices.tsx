import React from 'react';
import { InvoicesDashboard } from '@/features/invoices-gst/InvoicesDashboard';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * Every business needs proper tax invoices for their shipping expenses to file 
 * GST returns correctly. This module gives businesses clear, downloadable 
 * invoices for every billing cycle, breaks down exactly how much tax 
 * (CGST/SGST/IGST) they've paid, and generates a ready-to-use report their 
 * accountant can directly use when filing GST returns — saving time and 
 * avoiding tax filing errors.
 * ============================================================================
 */

export const Invoices: React.FC = () => {
  return <InvoicesDashboard />;
};
