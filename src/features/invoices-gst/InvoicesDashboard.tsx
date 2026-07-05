import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Receipt, 
  Download, 
  Coins, 
  AlertCircle, 
  CheckCircle2, 
  X,
  FileSpreadsheet
} from 'lucide-react';
import { 
  useGetInvoices, 
  useGetGSTSummary, 
  triggerGSTReportDownload 
} from './services/invoiceService';
import { GSTBreakdownChart } from './components/GSTBreakdownChart';
import { BulkDownloadBar } from './components/BulkDownloadBar';
import { InvoiceDetailView } from './components/InvoiceDetailView';
import { InvoicesTable } from './InvoicesTable';
import type { Invoice } from './types/invoice.types';
import { StatCard } from '@/features/ndr-management/components/StatCard';
import { Button } from '@/components/ui/Button';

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

export const InvoicesDashboard: React.FC = () => {
  // Query filters state
  const [rangeFilter, setRangeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('');
  
  // Selection states for bulk actions
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  // Drawer & Toast states
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Queries
  const { data: invoices, isLoading: isInvoicesLoading, refetch: refetchInvoices } = useGetInvoices({
    range: rangeFilter,
    status: statusFilter,
  });

  const { data: summary, isLoading: isSummaryLoading, refetch: refetchSummary } = useGetGSTSummary(rangeFilter);

  // Derive status breakdowns for stat cards
  const cardStats = useMemo(() => {
    if (!invoices) return { paidTotal: 0, outstandingTotal: 0 };
    
    let paidTotal = 0;
    let outstandingTotal = 0;

    invoices.forEach(inv => {
      if (inv.status === 'Paid') {
        paidTotal += inv.total;
      } else {
        // Unpaid or Overdue
        outstandingTotal += inv.total;
      }
    });

    return { paidTotal, outstandingTotal };
  }, [invoices]);

  const handleOpenDetails = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedInvoice(null);
  };

  const handlePaymentSuccess = (message: string) => {
    setToastMessage(message);
    refetchInvoices();
    refetchSummary();
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Checkbox interactions
  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    if (!invoices) return;
    if (selectedIds.length === invoices.length) {
      setSelectedIds([]); // Deselect all
    } else {
      setSelectedIds(invoices.map(i => i.id)); // Select all
    }
  };

  const selectedInvoices = useMemo(() => {
    if (!invoices) return [];
    return invoices.filter(inv => selectedIds.includes(inv.id));
  }, [invoices, selectedIds]);

  const handleGSTRDownload = () => {
    if (!invoices || invoices.length === 0) return;
    triggerGSTReportDownload(invoices);
    handlePaymentSuccess('GSTR-ready sales spreadsheet downloaded successfully.');
  };

  const hasInvoices = invoices && invoices.length > 0;

  return (
    <div className="flex flex-col gap-6 text-left relative min-h-[calc(100vh-10rem)]">
      {/* Toast popup */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-full px-4"
          >
            <div className="bg-emerald-600 border border-emerald-500 text-white p-3.5 rounded-2xl flex items-center justify-between gap-3.5 shadow-2xl">
              <div className="flex items-center gap-2.5 min-w-0">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-100" />
                <p className="text-xs font-bold leading-relaxed truncate text-left">
                  {toastMessage}
                </p>
              </div>
              <button
                onClick={() => setToastMessage(null)}
                className="p-1 rounded-lg hover:bg-emerald-500 text-emerald-100 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header section with GSTR action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-1 border-b border-gray-150/40">
        <div>
          <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">
            Invoices & GST Ledger
          </h1>
          <p className="text-sm text-gray-500 font-medium">Verify cargo shipping billing statements, audit SGST/CGST/IGST shares, and settle balances.</p>
        </div>

        {hasInvoices && (
          <Button
            onClick={handleGSTRDownload}
            className="py-2.5 px-4 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-primary-500/10 shrink-0 self-end sm:self-center"
          >
            <FileSpreadsheet className="h-4 w-4" /> GSTR Report (CSV)
          </Button>
        )}
      </div>

      {/* Stats Cards and Pie chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Stat Cards - 2x2 grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <StatCard
            title="Total Invoiced"
            value={(summary?.totalTaxableValue || 0) + (summary?.totalGstPaid || 0)}
            subtext="Combined shipping usage bills + GST paid"
            icon={<Receipt className="h-5 w-5" />}
            isLoading={isSummaryLoading}
          />

          <StatCard
            title="GST Paid"
            value={summary?.totalGstPaid || 0}
            subtext="Consolidated CGST/SGST/IGST tax volume"
            icon={<Coins className="h-5 w-5" />}
            isLoading={isSummaryLoading}
          />

          <StatCard
            title="Settled Payments"
            value={cardStats.paidTotal}
            subtext="Invoice totals paid and reconciled in ledger"
            icon={<CheckCircle2 className="h-5 w-5 text-emerald-500" />}
            isLoading={isInvoicesLoading}
          />

          <StatCard
            title="Outstanding Balance"
            value={cardStats.outstandingTotal}
            subtext="Awaiting payment cycles / Overdue bills"
            icon={<AlertCircle className="h-5 w-5 text-amber-500" />}
            isLoading={isInvoicesLoading}
          />
        </div>

        {/* Recharts GST Breakdown Pie Chart */}
        <div>
          <GSTBreakdownChart
            cgst={summary?.cgst || 0}
            sgst={summary?.sgst || 0}
            igst={summary?.igst || 0}
            isLoading={isSummaryLoading}
          />
        </div>
      </div>

      {/* Date Range & Status Filters bar */}
      <div className="p-4 bg-white/70 backdrop-blur-md border border-gray-100 shadow-glass rounded-2xl flex flex-wrap gap-4 items-center">
        {/* Date Selector */}
        <div className="flex flex-col gap-1 text-left min-w-[130px]">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Billing Period</span>
          <select
            value={rangeFilter}
            onChange={(e) => setRangeFilter(e.target.value)}
            className="bg-white border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold text-gray-600 focus:outline-hidden cursor-pointer"
          >
            <option value="all">All Statements</option>
            <option value="month">Current Month (June)</option>
            <option value="quarter">Last Quarter (May-June)</option>
          </select>
        </div>

        {/* Status selector */}
        <div className="flex flex-col gap-1 text-left min-w-[130px]">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Payment Status</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold text-gray-600 focus:outline-hidden cursor-pointer"
          >
            <option value="">All Invoices</option>
            <option value="Paid">Paid</option>
            <option value="Unpaid">Unpaid</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>

        {/* Reset Filter Button */}
        {(rangeFilter !== 'all' || statusFilter) && (
          <button
            onClick={() => { setRangeFilter('all'); setStatusFilter(''); }}
            className="text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors mt-4 self-center ml-auto cursor-pointer outline-hidden"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Invoices List Table Ledger */}
      <InvoicesTable
        data={invoices || []}
        isLoading={isInvoicesLoading}
        onOpenDetails={handleOpenDetails}
        selectedIds={selectedIds}
        onToggleSelect={handleToggleSelect}
        onToggleSelectAll={handleToggleSelectAll}
      />

      {/* Bulk action footer panel */}
      <BulkDownloadBar
        selectedInvoices={selectedInvoices}
        onClearSelection={() => setSelectedIds([])}
        onDownloadComplete={() => handlePaymentSuccess(`${selectedIds.length} invoice statements downloaded.`)}
      />

      {/* Invoice details slide drawer */}
      <InvoiceDetailView
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        invoice={selectedInvoice}
        onPaymentSuccess={handlePaymentSuccess}
      />

    </div>
  );
};
