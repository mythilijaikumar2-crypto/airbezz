import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRightLeft, 
  ChevronRight, 
  RotateCcw, 
  Truck, 
  Clipboard, 
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  FileText,
  User,
  MapPin
} from 'lucide-react';
import type { ReturnRecord, ReturnStatus, ReturnType } from './types/returns.types';
import { formatCurrency } from '@/utils/formatCurrency';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/utils/cn';

interface ReturnsTableProps {
  data: ReturnRecord[];
  isLoading: boolean;
  onOpenDetails: (record: ReturnRecord) => void;
  filters: {
    type: string;
    status: string;
  };
  setFilters: React.Dispatch<React.SetStateAction<{
    type: string;
    status: string;
  }>>;
}

export const ReturnsTable: React.FC<ReturnsTableProps> = ({
  data,
  isLoading,
  onOpenDetails,
  filters,
  setFilters,
}) => {
  // Returns status styling mapper
  const getStatusBadge = (status: ReturnStatus) => {
    switch (status) {
      case 'Initiated':
        return <Badge className="bg-slate-100 text-slate-700 border-slate-200">Initiated</Badge>;
      case 'In Transit Back':
        return <Badge variant="info" className="flex items-center gap-1">In Transit</Badge>;
      case 'Received':
        return (
          <div className="flex flex-col gap-1 items-start">
            <Badge variant="purple" className="flex items-center gap-1">Received</Badge>
            {/* Actionable inline quality audit warning */}
            <span className="text-[9px] font-bold text-amber-600 bg-amber-50 border border-amber-200/50 px-1.5 py-0.5 rounded flex items-center gap-0.5 mt-1 shrink-0 select-none">
              <AlertTriangle className="h-2.5 w-2.5" /> Awaiting Inspection
            </span>
          </div>
        );
      case 'Inspected':
        return <Badge variant="warning">Inspected</Badge>;
      case 'Refunded':
        return (
          <Badge variant="success" className="flex items-center gap-1">
            <CheckCircle className="h-3 w-3 shrink-0" />
            <span>Refunded</span>
          </Badge>
        );
      case 'Restocked':
        return (
          <Badge variant="success" className="flex items-center gap-1">
            <CheckCircle className="h-3 w-3 shrink-0" />
            <span>Restocked</span>
          </Badge>
        );
      case 'Rejected':
        return <Badge variant="error">Rejected</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  const getReasonColor = (type: ReturnType) => {
    return type === 'customer_return'
      ? 'bg-blue-50 text-blue-700 border-blue-200/40'
      : 'bg-orange-50 text-orange-700 border-orange-200/40';
  };

  // Find received items awaiting warehouse audits
  const uninspectedReceivedCount = data.filter(
    item => item.status === 'Received' && !item.inspection
  ).length;

  return (
    <div className="space-y-6">
      {/* Received/Awaiting Inspection top warning banner */}
      <AnimatePresence>
        {uninspectedReceivedCount > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -10 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
              <div className="flex items-start gap-3 text-left">
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-200 text-amber-600 shrink-0">
                  <Clipboard className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-sm text-primary-950">
                    Awaiting Warehouse Inspections
                  </h4>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed mt-0.5">
                    We detected <span className="text-amber-700 font-bold">{uninspectedReceivedCount} return cargo shipment(s)</span> arrived at the warehouse. Log quality audits to approve refunds or restock.
                  </p>
                </div>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFilters(p => ({ ...p, status: 'Received' }))}
                className="bg-white border-amber-200 text-amber-700 hover:bg-amber-50 text-xs font-bold py-1.5 px-3 shrink-0 self-end sm:self-center"
              >
                Inspect Items
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters Selectors */}
      <div className="p-4 bg-white/70 backdrop-blur-md border border-gray-100 shadow-glass rounded-2xl flex flex-wrap gap-4 items-center">
        {/* Type select */}
        <div className="flex flex-col gap-1 text-left min-w-[130px]">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Case Type</span>
          <select
            value={filters.type}
            onChange={(e) => setFilters(p => ({ ...p, type: e.target.value }))}
            className="bg-white border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold text-gray-600 focus:outline-hidden cursor-pointer"
          >
            <option value="">All Types</option>
            <option value="customer_return">Customer Return</option>
            <option value="rto">RTO (Origin Return)</option>
          </select>
        </div>

        {/* Status select */}
        <div className="flex flex-col gap-1 text-left min-w-[130px]">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Return Status</span>
          <select
            value={filters.status}
            onChange={(e) => setFilters(p => ({ ...p, status: e.target.value }))}
            className="bg-white border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold text-gray-600 focus:outline-hidden cursor-pointer"
          >
            <option value="">All Statuses</option>
            <option value="Initiated">Initiated</option>
            <option value="In Transit Back">In Transit Back</option>
            <option value="Received">Received</option>
            <option value="Inspected">Inspected</option>
            <option value="Refunded">Refunded</option>
            <option value="Restocked">Restocked</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Reset filter */}
        {(filters.type || filters.status) && (
          <button
            onClick={() => setFilters({ type: '', status: '' })}
            className="text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors mt-4 self-center ml-auto cursor-pointer outline-hidden"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Main Table view */}
      {data.length === 0 ? (
        <Card isHoverable={false} className="py-16 text-center bg-white/70 border border-gray-100 shadow-glass flex flex-col items-center justify-center">
          <div className="h-16 w-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 mb-4">
            <CheckCircle className="h-8 w-8" />
          </div>
          <div>
            <h3 className="font-heading font-extrabold text-lg text-primary-950">No returns or RTO cases to manage</h3>
            <p className="text-sm text-gray-400 mt-1 max-w-sm">All customer return claims and courier-returned deliveries are settled or inactive.</p>
          </div>
        </Card>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block w-full overflow-x-auto rounded-2xl border border-gray-100 shadow-glass bg-white/70 backdrop-blur-md">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Case ID</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Type</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Reason</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Customer</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Courier</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Value</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Status</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Expected Payout</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100/50 text-left">
                {isLoading ? (
                  Array.from({ length: 4 }).map((_, rIdx) => (
                    <tr key={rIdx} className="animate-pulse">
                      {Array.from({ length: 8 }).map((_, cIdx) => (
                        <td key={cIdx} className="px-6 py-4">
                          <div className="h-4 bg-gray-100 rounded-md w-3/4" />
                        </td>
                      ))}
                      <td className="px-6 py-4">
                        <div className="h-8 bg-gray-100 rounded-lg w-20 ml-auto" />
                      </td>
                    </tr>
                  ))
                ) : (
                  data.map((row) => (
                    <tr key={row.id} className="hover:bg-primary-50/5 transition-colors">
                      {/* Case ID */}
                      <td className="px-6 py-4">
                        <span className="font-bold text-primary-950">{row.id}</span>
                        <span className="text-[10px] text-gray-400 font-semibold block mt-0.5">Order: {row.originalOrderId}</span>
                      </td>

                      {/* Type Badge */}
                      <td className="px-6 py-4">
                        <motion.div
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                        >
                          <Badge className={cn('scale-95 text-[10px]', getReasonColor(row.type))}>
                            {row.type === 'customer_return' ? 'Return' : 'RTO'}
                          </Badge>
                        </motion.div>
                      </td>

                      {/* Reason */}
                      <td className="px-6 py-4 max-w-[180px] truncate font-semibold text-gray-600">
                        {row.reason}
                      </td>

                      {/* Customer */}
                      <td className="px-6 py-4 font-semibold text-gray-700">
                        {row.customerName}
                      </td>

                      {/* Courier */}
                      <td className="px-6 py-4 font-semibold text-gray-500">
                        {row.courier}
                      </td>

                      {/* Value */}
                      <td className="px-6 py-4 font-black text-gray-800">
                        {formatCurrency(row.value)}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        {getStatusBadge(row.status)}
                      </td>

                      {/* Expected Date */}
                      <td className="px-6 py-4 text-gray-550 font-semibold">
                        {row.expectedReturnDate}
                      </td>

                      {/* Action */}
                      <td className="px-6 py-4 text-right">
                        <Button
                          size="sm"
                          onClick={() => onOpenDetails(row)}
                          className="bg-white border border-gray-150 hover:bg-gray-50 text-primary-950 font-bold py-1.5 px-3.5 rounded-xl flex items-center gap-0.5 text-xs ml-auto shadow-xs"
                        >
                          Manage <ChevronRight className="h-3.5 w-3.5" />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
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
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              ))
            ) : (
              data.map((row) => (
                <div 
                  key={row.id}
                  className="bg-white border border-gray-100 rounded-2xl p-5 shadow-glass text-left space-y-4"
                >
                  {/* Header */}
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-bold text-primary-950 text-base">{row.id}</span>
                      <span className="text-[10px] text-gray-400 font-semibold block mt-0.5">Order: {row.originalOrderId}</span>
                    </div>
                    {getStatusBadge(row.status)}
                  </div>

                  {/* Details grid */}
                  <div className="grid grid-cols-2 gap-4 text-xs font-semibold border-t border-b border-gray-100/60 py-3">
                    <div>
                      <span className="text-gray-400 font-bold uppercase tracking-wider block text-[9px] mb-0.5">Type</span>
                      <Badge className={cn('scale-95 text-[10px]', getReasonColor(row.type))}>
                        {row.type === 'customer_return' ? 'Return' : 'RTO'}
                      </Badge>
                    </div>
                    <div>
                      <span className="text-gray-400 font-bold uppercase tracking-wider block text-[9px] mb-0.5">Value</span>
                      <span className="text-gray-800 font-black">{formatCurrency(row.value)}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 font-bold uppercase tracking-wider block text-[9px] mb-0.5">Customer</span>
                      <span className="text-gray-700">{row.customerName}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 font-bold uppercase tracking-wider block text-[9px] mb-0.5">Courier</span>
                      <span className="text-gray-750">{row.courier}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-between items-center pt-1">
                    <div className="text-[10px] font-bold text-gray-400 uppercase">
                      Est. Arrival: <span className="text-gray-600 font-extrabold">{row.expectedReturnDate}</span>
                    </div>

                    <Button
                      size="sm"
                      onClick={() => onOpenDetails(row)}
                      className="bg-white border border-gray-150 hover:bg-gray-50 text-primary-950 font-bold py-1.5 px-3 rounded-xl flex items-center gap-0.5 text-xs shadow-xs"
                    >
                      Manage <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
};
