import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, 
  ChevronDown, 
  ChevronUp, 
  Gavel, 
  Scale, 
  Clock, 
  FileText,
  FileCheck,
  TrendingDown,
  XCircle,
  ShieldCheck,
  ChevronRight,
  Package
} from 'lucide-react';
import type { WeightDiscrepancyRecord, DisputeStatus } from './types/dispute.types';
import { StatusStepper } from './components/StatusStepper';
import { formatCurrency } from '@/utils/formatCurrency';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

interface DisputeTableProps {
  data: WeightDiscrepancyRecord[];
  isLoading: boolean;
  onRaiseDispute: (record: WeightDiscrepancyRecord) => void;
}

export const DisputeTable: React.FC<DisputeTableProps> = ({
  data,
  isLoading,
  onRaiseDispute,
}) => {
  // Track which rows are expanded to show the dispute status stepper inline
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

  const toggleRow = (id: string) => {
    setExpandedRows(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getStatusBadge = (status: DisputeStatus) => {
    switch (status) {
      case 'Not Disputed':
        return (
          <Badge className="bg-slate-100 text-slate-700 border-slate-200">
            Not Disputed
          </Badge>
        );
      case 'Under Review':
        return (
          <Badge variant="info" className="flex items-center gap-1">
            <Clock className="h-3 w-3 shrink-0 animate-pulse" />
            <span>Under Review</span>
          </Badge>
        );
      case 'Resolved - Refunded':
        return (
          <Badge variant="success" className="flex items-center gap-1">
            <ShieldCheck className="h-3 w-3 shrink-0" />
            <span>Refunded</span>
          </Badge>
        );
      case 'Resolved - Rejected':
        return (
          <Badge variant="error" className="flex items-center gap-1">
            <XCircle className="h-3 w-3 shrink-0" />
            <span>Rejected</span>
          </Badge>
        );
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  return (
    <div className="w-full">
      {/* Desktop Table View */}
      <div className="hidden md:block w-full overflow-x-auto rounded-2xl border border-gray-100 shadow-glass bg-white/70 backdrop-blur-md">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-5 py-4 w-12 text-center" />
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Order ID</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Courier</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Declared Weight</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Charged Weight</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Difference</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Extra Charged</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Dispute Status</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100/50 text-left">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, rIdx) => (
                <tr key={rIdx} className="animate-pulse">
                  <td className="px-5 py-4 text-center">
                    <div className="h-4 w-4 bg-gray-100 rounded mx-auto" />
                  </td>
                  {Array.from({ length: 7 }).map((_, cIdx) => (
                    <td key={cIdx} className="px-6 py-4">
                      <div className="h-4 bg-gray-100 rounded-md w-3/4" />
                    </td>
                  ))}
                  <td className="px-6 py-4 text-right">
                    <div className="h-8 bg-gray-100 rounded-lg w-24 ml-auto" />
                  </td>
                </tr>
              ))
            ) : (
              data.map((row) => {
                const isDisputed = row.status !== 'Not Disputed';
                const isExpanded = !!expandedRows[row.id];

                return (
                  <React.Fragment key={row.id}>
                    <tr
                      onClick={() => isDisputed && toggleRow(row.id)}
                      className={cn(
                        'transition-colors duration-200 border-b border-gray-100/50',
                        isDisputed ? 'cursor-pointer hover:bg-primary-50/5' : '',
                        isExpanded ? 'bg-primary-50/10' : ''
                      )}
                    >
                      {/* Accordion trigger column */}
                      <td className="px-5 py-4 text-center" onClick={(e) => e.stopPropagation()}>
                        {isDisputed ? (
                          <button
                            onClick={() => toggleRow(row.id)}
                            className={cn(
                              'p-1.5 rounded-xl border border-gray-100 hover:border-primary-100 hover:bg-primary-50/50 text-gray-400 hover:text-primary-600 transition-all cursor-pointer outline-hidden',
                              isExpanded ? 'bg-primary-50 text-primary-600 border-primary-100' : ''
                            )}
                            aria-expanded={isExpanded}
                            aria-label={isExpanded ? 'Collapse stepper tracking' : 'Expand stepper tracking'}
                          >
                            {isExpanded ? <ChevronUp className="h-4 w-4 stroke-[2.5]" /> : <ChevronDown className="h-4 w-4 stroke-[2.5]" />}
                          </button>
                        ) : null}
                      </td>

                      {/* Order ID */}
                      <td className="px-6 py-4">
                        <span className="font-bold text-primary-950">{row.id}</span>
                        <span className="text-[10px] text-gray-400 font-semibold block mt-0.5">{row.dateFlagged}</span>
                      </td>

                      {/* Courier */}
                      <td className="px-6 py-4">
                        <span className="text-gray-600 font-semibold">{row.courier}</span>
                      </td>

                      {/* Declared */}
                      <td className="px-6 py-4">
                        <span className="text-gray-700 font-medium">
                          {row.declaredWeight.toFixed(2)} kg
                        </span>
                        <span className="text-[10px] text-gray-400 block mt-0.5">
                          {row.declaredLength}×{row.declaredWidth}×{row.declaredHeight} cm
                        </span>
                      </td>

                      {/* Charged */}
                      <td className="px-6 py-4 font-semibold text-gray-700">
                        <span>{row.chargedWeight.toFixed(2)} kg</span>
                        <span className="text-[10px] text-gray-400 block mt-0.5">
                          {row.chargedLength}×{row.chargedWidth}×{row.chargedHeight} cm
                        </span>
                      </td>

                      {/* Difference */}
                      <td className="px-6 py-4 font-bold text-rose-600">
                        +{row.difference.toFixed(2)} kg
                      </td>

                      {/* Cost Variance */}
                      <td className="px-6 py-4 font-black text-rose-600">
                        +{formatCurrency(row.extraAmount)}
                      </td>

                      {/* Status badge */}
                      <td className="px-6 py-4">
                        {getStatusBadge(row.status)}
                      </td>

                      {/* Action */}
                      <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                        {!isDisputed ? (
                          <Button
                            size="sm"
                            onClick={() => onRaiseDispute(row)}
                            className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-1.5 px-3 rounded-xl flex items-center gap-1 text-xs shadow-sm hover-lift ml-auto"
                          >
                            <Gavel className="h-3.5 w-3.5" /> Dispute
                          </Button>
                        ) : (
                          <button
                            onClick={() => toggleRow(row.id)}
                            className="text-xs font-bold text-primary-600 hover:text-primary-700 flex items-center gap-0.5 ml-auto cursor-pointer outline-hidden"
                          >
                            {isExpanded ? 'Hide Tracker' : 'Track Case'}
                          </button>
                        )}
                      </td>
                    </tr>

                    {/* Expandable Stepper Details */}
                    <tr>
                      <td colSpan={9} className="p-0 border-none">
                        <AnimatePresence initial={false}>
                          {isExpanded && isDisputed && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ 
                                height: 'auto', 
                                opacity: 1,
                                transition: {
                                  height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                                  opacity: { duration: 0.25, delay: 0.05 }
                                }
                              }}
                              exit={{ 
                                height: 0, 
                                opacity: 0,
                                transition: {
                                  height: { duration: 0.3, ease: 'easeInOut' },
                                  opacity: { duration: 0.15 }
                                }
                              }}
                              className="overflow-hidden bg-gray-50/40 border-b border-gray-100/30"
                            >
                              <div className="px-6 py-5 border-l-4 border-primary-500 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                                {/* Stepper Component */}
                                <div className="lg:col-span-2">
                                  <StatusStepper 
                                    status={row.status} 
                                    disputedDate={row.disputedDate} 
                                    resolutionDate={row.resolutionDate}
                                  />
                                </div>

                                {/* Dispute Details Case Box */}
                                <div className="p-4.5 bg-white border border-gray-100 rounded-2xl text-xs space-y-3.5 shadow-xs">
                                  <div className="flex justify-between pb-1.5 border-b border-gray-100">
                                    <span className="font-bold text-primary-950">Dispute Details</span>
                                    <span className="font-bold text-gray-400 font-mono">{row.disputeId}</span>
                                  </div>
                                  <div>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Disputed Note</span>
                                    <p className="text-gray-600 font-semibold leading-relaxed block italic">
                                      "{row.disputeNote || 'None'}"
                                    </p>
                                  </div>

                                  {/* Resolution reason if resolved */}
                                  {row.resolutionReason && (
                                    <div className="pt-2 border-t border-gray-100">
                                      <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Resolution Response</span>
                                      <p className={cn(
                                        'font-bold leading-relaxed',
                                        row.status === 'Resolved - Refunded' ? 'text-emerald-700' : 'text-rose-700'
                                      )}>
                                        {row.resolutionReason}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </td>
                    </tr>
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Stack View */}
      <div className="block md:hidden space-y-4 text-left">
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
          data.map((row) => {
            const isDisputed = row.status !== 'Not Disputed';
            const isExpanded = !!expandedRows[row.id];

            return (
              <div
                key={row.id}
                className={cn(
                  'bg-white border rounded-2xl p-5 shadow-glass transition-all relative space-y-4',
                  isExpanded ? 'border-primary-300 ring-1 ring-primary-300/10' : 'border-gray-100'
                )}
              >
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-primary-950 text-base">{row.id}</span>
                    <span className="text-[10px] text-gray-400 font-semibold block mt-0.5">Flagged: {row.dateFlagged}</span>
                  </div>
                  {getStatusBadge(row.status)}
                </div>

                {/* Details layout */}
                <div className="grid grid-cols-2 gap-4 text-xs font-semibold border-t border-b border-gray-100/60 py-3">
                  <div>
                    <span className="text-gray-400 font-bold uppercase tracking-wider block text-[9px] mb-0.5">Courier</span>
                    <span className="text-gray-800">{row.courier}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold uppercase tracking-wider block text-[9px] mb-0.5">Extra Charge</span>
                    <span className="text-rose-600 font-extrabold">{formatCurrency(row.extraAmount)}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold uppercase tracking-wider block text-[9px] mb-0.5">Declared Weight</span>
                    <span className="text-gray-700">{row.declaredWeight.toFixed(2)} kg</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold uppercase tracking-wider block text-[9px] mb-0.5">Charged Weight</span>
                    <span className="text-gray-700">{row.chargedWeight.toFixed(2)} kg</span>
                  </div>
                </div>

                {/* Action footer */}
                <div className="flex justify-between items-center">
                  <div className="text-[10px] font-bold text-rose-600 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded">
                    Diff: +{row.difference.toFixed(2)} kg
                  </div>

                  {!isDisputed ? (
                    <Button
                      size="sm"
                      onClick={() => onRaiseDispute(row)}
                      className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-1.5 px-3 rounded-xl flex items-center gap-1 text-xs"
                    >
                      <Gavel className="h-3.5 w-3.5" /> Dispute
                    </Button>
                  ) : (
                    <button
                      onClick={() => toggleRow(row.id)}
                      className="text-xs font-bold text-primary-600 hover:text-primary-700 flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Tracker' : 'Track Case'}</span>
                      <ChevronRight className={cn('h-4 w-4 transition-transform duration-200', isExpanded ? 'rotate-90' : '')} />
                    </button>
                  )}
                </div>

                {/* Mobile Stepper Accordion details */}
                <AnimatePresence initial={false}>
                  {isExpanded && isDisputed && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ 
                        height: 'auto', 
                        opacity: 1,
                        transition: { height: { duration: 0.3 } }
                      }}
                      exit={{ 
                        height: 0, 
                        opacity: 0,
                        transition: { height: { duration: 0.25 } }
                      }}
                      className="overflow-hidden mt-4 pt-4 border-t border-dashed border-gray-200 space-y-4"
                    >
                      {/* Stepper component */}
                      <StatusStepper 
                        status={row.status} 
                        disputedDate={row.disputedDate} 
                        resolutionDate={row.resolutionDate}
                      />

                      {/* Detail Case notes */}
                      <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-xs space-y-3">
                        <div className="flex justify-between border-b border-gray-200/50 pb-1.5 font-bold text-gray-500">
                          <span>Dispute Note</span>
                          <span className="font-mono">{row.disputeId}</span>
                        </div>
                        <p className="text-gray-600 leading-relaxed italic">
                          "{row.disputeNote || 'None'}"
                        </p>
                        {row.resolutionReason && (
                          <div className="pt-2 border-t border-gray-200/50">
                            <span className="text-[9px] font-bold text-gray-400 uppercase block mb-1">Resolution reason</span>
                            <p className={cn(
                              'font-bold leading-relaxed',
                              row.status === 'Resolved - Refunded' ? 'text-emerald-700' : 'text-rose-700'
                            )}>
                              {row.resolutionReason}
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
