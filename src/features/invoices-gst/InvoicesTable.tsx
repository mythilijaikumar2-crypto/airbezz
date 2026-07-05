import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Download, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  Eye,
  ArrowRight
} from 'lucide-react';
import type { Invoice, InvoiceStatus } from './types/invoice.types';
import { triggerBulkInvoiceDownload } from './services/invoiceService';
import { formatCurrency } from '@/utils/formatCurrency';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

interface InvoicesTableProps {
  data: Invoice[];
  isLoading: boolean;
  onOpenDetails: (invoice: Invoice) => void;
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
}

export const InvoicesTable: React.FC<InvoicesTableProps> = ({
  data,
  isLoading,
  onOpenDetails,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
}) => {
  
  const getStatusBadge = (status: InvoiceStatus) => {
    switch (status) {
      case 'Paid':
        return (
          <Badge variant="success" className="flex items-center gap-1">
            <CheckCircle className="h-3 w-3 shrink-0" />
            <span>Paid</span>
          </Badge>
        );
      case 'Overdue':
        return (
          <Badge variant="error" className="flex items-center gap-1">
            <AlertTriangle className="h-3 w-3 shrink-0 animate-pulse" />
            <span>Overdue</span>
          </Badge>
        );
      case 'Unpaid':
        return (
          <Badge variant="warning" className="flex items-center gap-1">
            <Clock className="h-3 w-3 shrink-0" />
            <span>Unpaid</span>
          </Badge>
        );
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  const isAllSelected = data.length > 0 && selectedIds.length === data.length;

  // Stagger configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="w-full">
      {/* Desktop Table View */}
      <div className="hidden md:block w-full overflow-x-auto rounded-3xl border border-gray-100 shadow-glass bg-white/70 backdrop-blur-md">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              {/* Checkbox select all */}
              <th className="px-5 py-4 w-12 text-center">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={onToggleSelectAll}
                  disabled={data.length === 0}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 h-4 w-4 cursor-pointer"
                  aria-label="Select all invoices"
                />
              </th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Invoice Number</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Billing Period</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Taxable Value</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">GST Tax</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Grand Total</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Status</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Due Date</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase text-right">Actions</th>
            </tr>
          </thead>
          <motion.tbody 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="divide-y divide-gray-100/50"
          >
            {isLoading ? (
              Array.from({ length: 4 }).map((_, rIdx) => (
                <tr key={rIdx} className="animate-pulse">
                  <td className="px-5 py-4 text-center">
                    <div className="h-4 w-4 bg-gray-100 rounded mx-auto" />
                  </td>
                  {Array.from({ length: 7 }).map((_, cIdx) => (
                    <td key={cIdx} className="px-6 py-4">
                      <div className="h-4 bg-gray-100 rounded w-3/4" />
                    </td>
                  ))}
                  <td className="px-6 py-4">
                    <div className="h-8 bg-gray-100 rounded-lg w-20 ml-auto" />
                  </td>
                </tr>
              ))
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-6 py-12 text-center text-gray-400 italic">No invoices recorded</td>
              </tr>
            ) : (
              data.map((row) => {
                const isSelected = selectedIds.includes(row.id);
                return (
                  <tr 
                    key={row.id} 
                    className={cn(
                      'hover:bg-primary-50/5 transition-colors',
                      isSelected ? 'bg-primary-50/5' : ''
                    )}
                  >
                    {/* Checkbox single select */}
                    <td className="px-5 py-4 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleSelect(row.id)}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 h-4 w-4 cursor-pointer"
                        aria-label={`Select invoice ${row.id}`}
                      />
                    </td>

                    {/* Invoice ID */}
                    <td className="px-6 py-4 font-bold text-primary-950 font-mono">
                      {row.id}
                    </td>

                    {/* Period */}
                    <td className="px-6 py-4 text-gray-700 font-semibold">
                      {row.billingPeriod}
                    </td>

                    {/* Taxable */}
                    <td className="px-6 py-4 font-semibold text-gray-650">
                      {formatCurrency(row.amount)}
                    </td>

                    {/* GST */}
                    <td className="px-6 py-4 font-semibold text-gray-650">
                      {formatCurrency(row.gstAmount)}
                    </td>

                    {/* Total */}
                    <td className="px-6 py-4 font-black text-gray-800">
                      {formatCurrency(row.total)}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                      >
                        {getStatusBadge(row.status)}
                      </motion.div>
                    </td>

                    {/* Due date */}
                    <td className="px-6 py-4 text-gray-500 font-semibold">
                      {row.dueDate}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onOpenDetails(row)}
                        className="bg-white border-gray-150 hover:bg-gray-50 text-gray-700 font-bold py-1 px-2.5 inline-flex items-center gap-1"
                        aria-label={`Inspect details of invoice ${row.id}`}
                      >
                        <Eye className="h-3.5 w-3.5" /> Details
                      </Button>
                      
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => triggerBulkInvoiceDownload([row])}
                        className="bg-white border-gray-150 hover:bg-gray-50 text-gray-700 font-bold py-1 px-2.5 inline-flex items-center gap-1"
                        aria-label={`Download invoice ${row.id} statement`}
                      >
                        <Download className="h-3.5 w-3.5" /> Download
                      </Button>
                    </td>
                  </tr>
                );
              })
            )}
          </motion.tbody>
        </table>
      </div>

      {/* Mobile Stacked Card View */}
      <div className="block md:hidden space-y-4">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, rIdx) => (
            <div key={rIdx} className="bg-white p-5 rounded-2xl border border-gray-100 animate-pulse space-y-3">
              <div className="flex justify-between">
                <div className="h-4 bg-gray-200 rounded w-1/3" />
                <div className="h-4 bg-gray-200 rounded w-1/4" />
              </div>
              <div className="h-3 bg-gray-200 rounded w-2/3" />
            </div>
          ))
        ) : data.length === 0 ? (
          <div className="py-12 text-center text-gray-400 italic">No invoices recorded</div>
        ) : (
          data.map((row) => {
            const isSelected = selectedIds.includes(row.id);
            return (
              <div 
                key={row.id}
                className={cn(
                  'bg-white border rounded-2xl p-5 shadow-glass text-left space-y-4 transition-all',
                  isSelected ? 'border-primary-300 ring-1 ring-primary-300/10' : 'border-gray-100'
                )}
              >
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelect(row.id)}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 h-4.5 w-4.5 cursor-pointer shrink-0"
                      aria-label={`Select invoice ${row.id}`}
                    />
                    <div>
                      <span className="font-bold text-primary-950 text-xs block leading-tight font-mono">{row.id}</span>
                      <span className="text-[10px] text-gray-450 font-semibold block mt-0.5">{row.billingPeriod}</span>
                    </div>
                  </div>
                  {getStatusBadge(row.status)}
                </div>

                {/* Billing amounts details */}
                <div className="grid grid-cols-3 gap-2 text-xs font-semibold border-t border-b border-gray-100/60 py-3 text-center">
                  <div>
                    <span className="text-gray-450 font-bold uppercase tracking-wider block text-[8px] mb-0.5">Taxable</span>
                    <span className="text-gray-700">{formatCurrency(row.amount)}</span>
                  </div>
                  <div>
                    <span className="text-gray-450 font-bold uppercase tracking-wider block text-[8px] mb-0.5">GST Tax</span>
                    <span className="text-gray-700">{formatCurrency(row.gstAmount)}</span>
                  </div>
                  <div>
                    <span className="text-gray-450 font-bold uppercase tracking-wider block text-[8px] mb-0.5">Total</span>
                    <span className="text-gray-900 font-extrabold">{formatCurrency(row.total)}</span>
                  </div>
                </div>

                {/* Mobile actions */}
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-bold text-gray-400 uppercase">
                    Due: <span className="text-gray-600 font-extrabold">{row.dueDate}</span>
                  </span>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onOpenDetails(row)}
                      className="bg-white border-gray-150 hover:bg-gray-50 text-gray-700 font-bold py-1.5 px-3 rounded-xl flex items-center gap-0.5 text-xs shadow-xs"
                    >
                      Inspect <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
