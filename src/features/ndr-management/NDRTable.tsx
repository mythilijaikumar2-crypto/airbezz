import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PhoneCall, 
  RefreshCw, 
  Reply, 
  AlertTriangle,
  MoreVertical,
  Calendar,
  MapPin,
  FileText,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import type { NDRRecord, NDRStatus, NDRReason } from './types/ndr.types';
import { 
  useReattemptNDRMutation, 
  useRTONDRMutation 
} from './services/ndrService';
import { cn } from '@/utils/cn';

interface NDRTableProps {
  data: NDRRecord[];
  isLoading: boolean;
  selectedIds: string[];
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  onOpenContactLog: (ndr: NDRRecord) => void;
  onSuccessAnimation: (id: string) => void;
  dismissingIds: string[];
}

export const NDRTable: React.FC<NDRTableProps> = ({
  data,
  isLoading,
  selectedIds,
  setSelectedIds,
  onOpenContactLog,
  onSuccessAnimation,
  dismissingIds,
}) => {
  // Mobile dropdown state
  const [mobileMenuOpen, setMobileMenuOpen] = useState<string | null>(null);

  // Re-attempt single modal form states
  const [activeReattemptNdr, setActiveReattemptNdr] = useState<NDRRecord | null>(null);
  const [preferredDate, setPreferredDate] = useState('');
  const [updatedAddress, setUpdatedAddress] = useState('');
  const [courierNote, setCourierNote] = useState('');

  // Mutations
  const reattemptMutation = useReattemptNDRMutation();
  const rtoMutation = useRTONDRMutation();

  // Check if NDR needs action and is older than 3 days
  const isUrgentNDR = (ndr: NDRRecord) => {
    if (ndr.status !== 'Action Required') return false;
    const createdTime = +new Date(ndr.createdDate);
    const now = +new Date('2026-07-05'); // Local date relative to current metadata
    const diffTime = now - createdTime;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 3;
  };

  // Checkbox handlers
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      // Only select actionable rows
      const actionableIds = data
        .filter(ndr => ndr.status === 'Action Required' && !dismissingIds.includes(ndr.id))
        .map(ndr => ndr.id);
      setSelectedIds(actionableIds);
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds(prev => [...prev, id]);
    } else {
      setSelectedIds(prev => prev.filter(rowId => rowId !== id));
    }
  };

  // Reattempt form submit handler
  const handleReattemptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReattemptNdr) return;

    reattemptMutation.mutate(
      {
        orderId: activeReattemptNdr.id,
        preferredDate,
        updatedAddress: updatedAddress.trim() || undefined,
        courierNote: courierNote.trim() || undefined,
      },
      {
        onSuccess: (id) => {
          onSuccessAnimation(id);
          setActiveReattemptNdr(null);
          setPreferredDate('');
          setUpdatedAddress('');
          setCourierNote('');
        },
      }
    );
  };

  // Single RTO Trigger
  const handleRTOTrigger = (id: string) => {
    if (confirm('Are you sure you want to mark this shipment as RTO (Return to Origin)?')) {
      rtoMutation.mutate(id, {
        onSuccess: (resId) => {
          onSuccessAnimation(resId);
        },
      });
    }
  };

  // Reason tag color selector
  const getReasonColor = (reason: NDRReason) => {
    switch (reason) {
      case 'Customer not available':
        return 'bg-amber-50 text-amber-700 border-amber-200/50';
      case 'Address incorrect':
        return 'bg-rose-50 text-rose-700 border-rose-200/50';
      case 'Refused to accept':
        return 'bg-red-50 text-red-700 border-red-200/50';
      case 'Pincode unserviceable':
        return 'bg-purple-50 text-purple-700 border-purple-200/50';
      case 'Delivery delayed':
        return 'bg-blue-50 text-blue-700 border-blue-200/50';
    }
  };

  const getStatusBadge = (status: NDRStatus) => {
    switch (status) {
      case 'Action Required':
        return <Badge variant="warning">Needs Action</Badge>;
      case 'Re-attempt Scheduled':
        return <Badge variant="info">Re-attempt Scheduled</Badge>;
      case 'RTO Initiated':
        return <Badge variant="error">RTO Initiated</Badge>;
      case 'Resolved':
        return <Badge variant="success">Resolved</Badge>;
    }
  };

  const actionableCount = data.filter(ndr => ndr.status === 'Action Required' && !dismissingIds.includes(ndr.id)).length;
  const allSelected = actionableCount > 0 && selectedIds.length === actionableCount;

  return (
    <div className="w-full">
      {/* Desktop View */}
      <div className="hidden md:block w-full overflow-x-auto rounded-2xl border border-gray-100 shadow-glass bg-white/70 backdrop-blur-md">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              {/* Checkbox Header */}
              <th className="px-5 py-4 w-12 text-center">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={handleSelectAll}
                  disabled={actionableCount === 0}
                  className="rounded-md border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer h-4 w-4"
                  aria-label="Select all NDR orders"
                />
              </th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Order ID</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Customer</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Pincode</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Courier</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Reason</th>
              <th className="px-5 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase text-center">Attempts</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Last Attempt</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100/50">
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
                  <td className="px-6 py-4">
                    <div className="h-8 bg-gray-100 rounded-lg w-20 ml-auto" />
                  </td>
                </tr>
              ))
            ) : (
              data.map((row) => {
                const isSelected = selectedIds.includes(row.id);
                const isActionable = row.status === 'Action Required' && !dismissingIds.includes(row.id);
                const urgent = isUrgentNDR(row);
                const isDismissing = dismissingIds.includes(row.id);

                return (
                  <tr
                    key={row.id}
                    className={cn(
                      'transition-all duration-300',
                      isSelected ? 'bg-primary-50/15' : 'hover:bg-primary-50/5',
                      isDismissing ? 'bg-emerald-50/40 opacity-55 text-emerald-950 pointer-events-none' : ''
                    )}
                  >
                    {/* Checkbox cell */}
                    <td className="px-5 py-4 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => handleSelectRow(row.id, e.target.checked)}
                        disabled={!isActionable}
                        className="rounded-md border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer h-4 w-4 disabled:opacity-30 disabled:cursor-not-allowed"
                        aria-label={`Select order ${row.id}`}
                      />
                    </td>

                    {/* Order ID & Urgency Flag */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-primary-950">{row.id}</span>
                        {urgent && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                            className="bg-rose-50 text-rose-600 border border-rose-200/50 p-1 rounded-lg flex items-center justify-center shrink-0"
                            title="NDR older than 3 days without resolution action"
                          >
                            <AlertTriangle className="h-3.5 w-3.5" />
                          </motion.span>
                        )}
                      </div>
                    </td>

                    {/* Customer */}
                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-700">{row.customerName}</span>
                    </td>

                    {/* Pincode */}
                    <td className="px-6 py-4">
                      <span className="text-gray-500 font-semibold font-mono">{row.pincode}</span>
                    </td>

                    {/* Courier */}
                    <td className="px-6 py-4">
                      <span className="text-gray-600 font-semibold">{row.courier}</span>
                    </td>

                    {/* NDR Reason */}
                    <td className="px-6 py-4">
                      <Badge className={cn('scale-95 text-[10px]', getReasonColor(row.reason))}>
                        {row.reason}
                      </Badge>
                    </td>

                    {/* Attempts */}
                    <td className="px-5 py-4 text-center font-bold text-gray-700">
                      {row.attemptCount}
                    </td>

                    {/* Last Attempt */}
                    <td className="px-6 py-4 text-gray-500 font-semibold">
                      {row.lastAttemptDate}
                    </td>

                    {/* Row Actions */}
                    <td className="px-6 py-4 text-right">
                      {isDismissing ? (
                        <span className="text-emerald-600 font-bold text-xs flex items-center justify-end gap-1">
                          <CheckCircle2 className="h-4.5 w-4.5" /> Saving...
                        </span>
                      ) : row.status === 'Action Required' ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              setActiveReattemptNdr(row);
                              setPreferredDate(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
                            }}
                            className="p-1.5 rounded-lg border border-gray-100 hover:border-primary-100 hover:bg-primary-50/50 text-gray-500 hover:text-primary-600 transition-all cursor-pointer outline-hidden"
                            title="Schedule Re-attempt"
                          >
                            <RefreshCw className="h-4 w-4" />
                          </button>
                          
                          <button
                            onClick={() => handleRTOTrigger(row.id)}
                            className="p-1.5 rounded-lg border border-gray-100 hover:border-rose-100 hover:bg-rose-50/50 text-gray-500 hover:text-rose-600 transition-all cursor-pointer outline-hidden"
                            title="Mark as Return To Origin (RTO)"
                          >
                            <Reply className="h-4 w-4" />
                          </button>

                          <button
                            onClick={() => onOpenContactLog(row)}
                            className="p-1.5 rounded-lg border border-gray-100 hover:border-emerald-100 hover:bg-emerald-50/50 text-gray-500 hover:text-emerald-600 transition-all cursor-pointer outline-hidden"
                            title="Contact Customer / Log Attempt"
                          >
                            <PhoneCall className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-2 text-right">
                          {getStatusBadge(row.status)}
                          <button
                            onClick={() => onOpenContactLog(row)}
                            className="p-1.5 rounded-lg border border-gray-100 hover:bg-gray-50 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer outline-hidden"
                            title="View Contact History"
                          >
                            <FileText className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Stack View */}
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
          data.map((row) => {
            const isSelected = selectedIds.includes(row.id);
            const isActionable = row.status === 'Action Required' && !dismissingIds.includes(row.id);
            const urgent = isUrgentNDR(row);
            const isMenuOpen = mobileMenuOpen === row.id;
            const isDismissing = dismissingIds.includes(row.id);

            return (
              <div
                key={row.id}
                className={cn(
                  'bg-white border rounded-2xl p-5 shadow-glass transition-all relative text-left space-y-3.5',
                  isSelected ? 'border-primary-300 ring-1 ring-primary-300/30' : 'border-gray-100',
                  isDismissing ? 'bg-emerald-50/40 opacity-60' : ''
                )}
              >
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    {isActionable && (
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => handleSelectRow(row.id, e.target.checked)}
                        className="rounded-md border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer h-4 w-4 mr-1"
                        aria-label={`Select order ${row.id}`}
                      />
                    )}
                    <span className="font-bold text-primary-950 text-base">{row.id}</span>
                    {urgent && (
                      <span className="bg-rose-50 text-rose-600 border border-rose-200/50 p-1 rounded-lg shrink-0">
                        <AlertTriangle className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                  
                  {/* Action dropdown or static badge */}
                  <div className="relative">
                    {isDismissing ? (
                      <span className="text-emerald-600 font-bold text-xs flex items-center gap-1">
                        <CheckCircle2 className="h-4 w-4" /> Saving...
                      </span>
                    ) : row.status === 'Action Required' ? (
                      <>
                        <button
                          onClick={() => setMobileMenuOpen(isMenuOpen ? null : row.id)}
                          className="p-1 rounded-lg border border-gray-100 hover:bg-gray-50 text-gray-500 cursor-pointer outline-hidden"
                          aria-label="Actions Menu"
                        >
                          <MoreVertical className="h-4.5 w-4.5" />
                        </button>
                        {isMenuOpen && (
                          <>
                            <div className="fixed inset-0 z-10" onClick={() => setMobileMenuOpen(null)} />
                            <div className="absolute right-0 mt-1.5 w-40 bg-white border border-gray-100 rounded-xl shadow-xl z-20 py-1.5 text-xs text-left">
                              <button
                                onClick={() => {
                                  setMobileMenuOpen(null);
                                  setActiveReattemptNdr(row);
                                  setPreferredDate(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
                                }}
                                className="w-full text-left px-3 py-2 hover:bg-gray-50 text-gray-700 font-semibold flex items-center gap-1.5"
                              >
                                <RefreshCw className="h-3.5 w-3.5 text-gray-400" /> Re-attempt
                              </button>
                              <button
                                onClick={() => {
                                  setMobileMenuOpen(null);
                                  handleRTOTrigger(row.id);
                                }}
                                className="w-full text-left px-3 py-2 hover:bg-gray-50 text-rose-600 font-semibold flex items-center gap-1.5"
                              >
                                <Reply className="h-3.5 w-3.5 text-gray-400" /> RTO
                              </button>
                              <button
                                onClick={() => {
                                  setMobileMenuOpen(null);
                                  onOpenContactLog(row);
                                }}
                                className="w-full text-left px-3 py-2 hover:bg-gray-50 text-emerald-600 font-semibold flex items-center gap-1.5"
                              >
                                <PhoneCall className="h-3.5 w-3.5 text-gray-400" /> Contact Customer
                              </button>
                            </div>
                          </>
                        )}
                      </>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        {getStatusBadge(row.status)}
                        <button
                          onClick={() => onOpenContactLog(row)}
                          className="p-1 rounded-lg border border-gray-100 hover:bg-gray-50 text-gray-400 cursor-pointer"
                        >
                          <FileText className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Details grid */}
                <div className="space-y-1.5 text-xs font-semibold text-gray-600">
                  <div>Customer: <span className="text-gray-800 font-bold">{row.customerName}</span></div>
                  <div className="flex gap-4">
                    <div>Pincode: <span className="text-gray-700 font-mono">{row.pincode}</span></div>
                    <div>Courier: <span className="text-gray-700">{row.courier}</span></div>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <span>Reason:</span>
                    <Badge className={cn('scale-95 text-[10px]', getReasonColor(row.reason))}>
                      {row.reason}
                    </Badge>
                  </div>
                </div>

                {/* Attempt and Dates footer */}
                <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-wider pt-3 border-t border-gray-100/60">
                  <div>
                    Attempts: <span className="text-primary-950 font-extrabold text-xs">{row.attemptCount}</span>
                  </div>
                  <div>
                    Last Attempt: <span className="text-gray-600 font-extrabold text-xs">{row.lastAttemptDate}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* SINGLE RE-ATTEMPT MODAL FORM */}
      {activeReattemptNdr && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl max-w-md w-full border border-gray-100 shadow-2xl p-6 text-left"
          >
            <h3 className="font-heading font-extrabold text-lg text-primary-950 mb-1 flex items-center gap-1.5">
              <Calendar className="h-5 w-5 text-primary-600" /> Re-attempt Delivery
            </h3>
            <p className="text-xs text-gray-400 mb-4">
              Order: <span className="font-bold text-gray-600">{activeReattemptNdr.id}</span> — {activeReattemptNdr.customerName}
            </p>

            <form onSubmit={handleReattemptSubmit} className="flex flex-col gap-4">
              {/* Preferred Date */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-gray-400" /> Preferred Delivery Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-700 shadow-xs focus:outline-hidden focus:ring-1 focus:ring-primary-500"
                  required
                  disabled={reattemptMutation.isPending}
                />
              </div>

              {/* Updated Address */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-gray-400" /> Updated Delivery Address (Optional)
                </label>
                <textarea
                  placeholder="Enter corrected landmark or door details if address was incorrect..."
                  value={updatedAddress}
                  onChange={(e) => setUpdatedAddress(e.target.value)}
                  className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-gray-700 shadow-xs focus:outline-hidden focus:ring-1 focus:ring-primary-500 min-h-16"
                  disabled={reattemptMutation.isPending}
                />
              </div>

              {/* Note to Courier */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5 text-gray-400" /> Note to Courier Agent (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Call customer before delivery, Deliver after 2 PM"
                  value={courierNote}
                  onChange={(e) => setCourierNote(e.target.value)}
                  className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2 text-xs font-semibold text-gray-700 shadow-xs focus:outline-hidden focus:ring-1 focus:ring-primary-500"
                  disabled={reattemptMutation.isPending}
                />
              </div>

              <div className="flex gap-3 mt-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1 py-2.5" 
                  onClick={() => setActiveReattemptNdr(null)}
                  disabled={reattemptMutation.isPending}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1 py-2.5 flex items-center justify-center gap-1"
                  disabled={reattemptMutation.isPending}
                >
                  {reattemptMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Scheduling...
                    </>
                  ) : (
                    'Schedule'
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};
