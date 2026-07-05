import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { Invoice, GSTSummary, InvoiceStatus } from '../types/invoice.types';

// Mutable in-memory DB
let mockInvoices: Invoice[] = [
  {
    id: 'INV-2026-004',
    billingPeriod: '16-30 Jun 2026',
    amount: 12000,
    gstAmount: 2160,
    total: 14160,
    status: 'Unpaid',
    dueDate: '2026-07-10',
    invoiceDate: '2026-07-01',
    consigneeState: 'Maharashtra', // Intrastate -> CGST/SGST
    gstBreakdown: { cgst: 1080, sgst: 1080, igst: 0 },
    lineItems: [
      { description: 'Forward Shipping Charges (HSN 9968)', hsnCode: '9968', amount: 8500, gstRate: 18, gstAmount: 1530, total: 10030 },
      { description: 'COD Collection Processing Fees (HSN 9971)', hsnCode: '9971', amount: 1200, gstRate: 18, gstAmount: 216, total: 1416 },
      { description: 'Weight Discrepancy Adjustments (HSN 9968)', hsnCode: '9968', amount: 1500, gstRate: 18, gstAmount: 270, total: 1770 },
      { description: 'Reverse RTO Shipping Fees (HSN 9968)', hsnCode: '9968', amount: 800, gstRate: 18, gstAmount: 144, total: 944 }
    ]
  },
  {
    id: 'INV-2026-003',
    billingPeriod: '1-15 Jun 2026',
    amount: 15500,
    gstAmount: 2790,
    total: 18290,
    status: 'Paid',
    dueDate: '2026-06-25',
    invoiceDate: '2026-06-16',
    consigneeState: 'Karnataka', // Interstate -> IGST
    gstBreakdown: { cgst: 0, sgst: 0, igst: 2790 },
    lineItems: [
      { description: 'Forward Shipping Charges (HSN 9968)', hsnCode: '9968', amount: 11000, gstRate: 18, gstAmount: 1980, total: 12980 },
      { description: 'COD Collection Processing Fees (HSN 9971)', hsnCode: '9971', amount: 2500, gstRate: 18, gstAmount: 450, total: 2950 },
      { description: 'Weight Discrepancy Adjustments (HSN 9968)', hsnCode: '9968', amount: 2000, gstRate: 18, gstAmount: 360, total: 2360 }
    ]
  },
  {
    id: 'INV-2026-002',
    billingPeriod: '16-31 May 2026',
    amount: 8000,
    gstAmount: 1440,
    total: 9440,
    status: 'Overdue',
    dueDate: '2026-06-10',
    invoiceDate: '2026-06-01',
    consigneeState: 'Maharashtra', // Intrastate -> CGST/SGST
    gstBreakdown: { cgst: 720, sgst: 720, igst: 0 },
    lineItems: [
      { description: 'Forward Shipping Charges (HSN 9968)', hsnCode: '9968', amount: 6000, gstRate: 18, gstAmount: 1080, total: 7080 },
      { description: 'COD Collection Processing Fees (HSN 9971)', hsnCode: '9971', amount: 1000, gstRate: 18, gstAmount: 180, total: 1180 },
      { description: 'Reverse RTO Shipping Fees (HSN 9968)', hsnCode: '9968', amount: 1000, gstRate: 18, gstAmount: 180, total: 1180 }
    ]
  },
  {
    id: 'INV-2026-001',
    billingPeriod: '1-15 May 2026',
    amount: 14200,
    gstAmount: 2556,
    total: 16756,
    status: 'Paid',
    dueDate: '2026-05-25',
    invoiceDate: '2026-05-16',
    consigneeState: 'Delhi', // Interstate -> IGST
    gstBreakdown: { cgst: 0, sgst: 0, igst: 2556 },
    lineItems: [
      { description: 'Forward Shipping Charges (HSN 9968)', hsnCode: '9968', amount: 10500, gstRate: 18, gstAmount: 1890, total: 12390 },
      { description: 'COD Collection Processing Fees (HSN 9971)', hsnCode: '9971', amount: 1500, gstRate: 18, gstAmount: 270, total: 1770 },
      { description: 'Weight Discrepancy Adjustments (HSN 9968)', hsnCode: '9968', amount: 2200, gstRate: 18, gstAmount: 396, total: 2596 }
    ]
  }
];

export const useGetInvoices = (filters: { range?: string; status?: string } = {}) => {
  return useQuery<Invoice[]>({
    queryKey: ['invoices-list', filters],
    queryFn: async () => {
      // Latency simulation (300ms)
      await new Promise(resolve => setTimeout(resolve, 300));
      
      let filtered = [...mockInvoices];

      // Filter by billing range
      if (filters.range && filters.range !== 'all') {
        if (filters.range === 'month') {
          // Only show June 2026 Invoices
          filtered = filtered.filter(item => item.invoiceDate.includes('-06-'));
        } else if (filters.range === 'quarter') {
          // May and June 2026 Invoices
          filtered = filtered.filter(item => item.invoiceDate.includes('-06-') || item.invoiceDate.includes('-05-'));
        }
      }

      // Filter by payment status
      if (filters.status) {
        filtered = filtered.filter(item => item.status === filters.status);
      }

      return filtered;
    }
  });
};

export const useGetGSTSummary = (range = 'all') => {
  return useQuery<GSTSummary>({
    queryKey: ['gst-summary', range],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 200));

      let filtered = [...mockInvoices];
      if (range === 'month') {
        filtered = filtered.filter(item => item.invoiceDate.includes('-06-'));
      } else if (range === 'quarter') {
        filtered = filtered.filter(item => item.invoiceDate.includes('-06-') || item.invoiceDate.includes('-05-'));
      }

      let taxable = 0;
      let gst = 0;
      let cgst = 0;
      let sgst = 0;
      let igst = 0;

      filtered.forEach(inv => {
        taxable += inv.amount;
        gst += inv.gstAmount;
        cgst += inv.gstBreakdown.cgst;
        sgst += inv.gstBreakdown.sgst;
        igst += inv.gstBreakdown.igst;
      });

      return {
        totalTaxableValue: taxable,
        totalGstPaid: gst,
        cgst,
        sgst,
        igst,
        currency: 'INR'
      };
    }
  });
};

// Mutation: Pay Invoice (Mock gateway flow)
export const usePayInvoiceMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (invoiceId: string) => {
      // Payment cycle processing lag (1200ms)
      await new Promise(resolve => setTimeout(resolve, 1200));

      const idx = mockInvoices.findIndex(inv => inv.id === invoiceId);
      if (idx !== -1) {
        mockInvoices[idx] = {
          ...mockInvoices[idx],
          status: 'Paid'
        };
      }
      return invoiceId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invoices-list'] });
      queryClient.invalidateQueries({ queryKey: ['gst-summary'] });
    }
  });
};

// Download combined zip/pdf exporter
export const triggerBulkInvoiceDownload = (invoices: Invoice[]) => {
  const invoiceHeaders = invoices.map(inv => `
==================================================
TAX INVOICE: ${inv.id} (Status: ${inv.status.toUpperCase()})
==================================================
Billing Cycle: ${inv.billingPeriod}
Date Generated: ${inv.invoiceDate} | Due Date: ${inv.dueDate}
Business State: ${inv.consigneeState}

Line Items:
--------------------------------------------------
${inv.lineItems.map((item, idx) => `${idx+1}. ${item.description}
   HSN: ${item.hsnCode} | Taxable: ₹${item.amount.toFixed(2)} | GST Rate: ${item.gstRate}%
   GST Amount: ₹${item.gstAmount.toFixed(2)} | Total: ₹${item.total.toFixed(2)}`).join('\n\n')}
--------------------------------------------------
SUBTOTAL TAXABLE: ₹${inv.amount.toFixed(2)}
CGST: ₹${inv.gstBreakdown.cgst.toFixed(2)} | SGST: ₹${inv.gstBreakdown.sgst.toFixed(2)} | IGST: ₹${inv.gstBreakdown.igst.toFixed(2)}
GRAND TOTAL (INR): ₹${inv.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
==================================================
`).join('\n\n\n');

  const docBody = `AIRBEEZ BULK INVOICE ARCHIVE BUNDLE
Exported: ${new Date().toISOString().split('T')[0]}
Invoices Count: ${invoices.length}

${invoiceHeaders}`;

  const blob = new Blob([docBody], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `AIRBEEZ_Bulk_Invoices_Bundle.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// GSTR-ready accountant CSV exporter
export const triggerGSTReportDownload = (invoices: Invoice[]) => {
  const csvHeaders = 'Invoice Number,Invoice Date,Billing Period,Place of Supply,Taxable Value,CGST,SGST,IGST,Total Tax,Grand Total\n';
  const csvRows = invoices.map(inv => {
    return `${inv.id},${inv.invoiceDate},"${inv.billingPeriod}",${inv.consigneeState},${inv.amount},${inv.gstBreakdown.cgst},${inv.gstBreakdown.sgst},${inv.gstBreakdown.igst},${inv.gstAmount},${inv.total}`;
  }).join('\n');

  const blob = new Blob([csvHeaders + csvRows], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `GSTR_Sales_Summary_Report_AIRBEEZ.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
