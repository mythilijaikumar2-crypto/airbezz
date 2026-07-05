import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  MapPin, 
  User, 
  Truck, 
  Check, 
  Circle,
  TrendingDown, 
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Loader2,
  DollarSign,
  PackageCheck,
  X
} from 'lucide-react';
import { SlideOverDrawer } from '@/components/ui/SlideOverDrawer';
import { Button } from '@/components/ui/Button';
import { InspectionChecklist } from './InspectionChecklist';
import type { 
  ReturnRecord, 
  InspectionCondition, 
  RefundMethod 
} from '../types/returns.types';
import { 
  useInspectReturnMutation,
  useApproveRefundMutation,
  useRestockItemMutation,
  useRejectReturnMutation 
} from '../services/returnsService';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/utils/cn';
import { Badge } from '@/components/ui/Badge';

interface ReturnDetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  record: ReturnRecord | null;
  onActionSuccess: (message: string) => void;
}

export const ReturnDetailDrawer: React.FC<ReturnDetailDrawerProps> = ({
  isOpen,
  onClose,
  record,
  onActionSuccess,
}) => {
  // Decision forms states
  const [showRefundForm, setShowRefundForm] = useState(false);
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [refundMethod, setRefundMethod] = useState<RefundMethod>('wallet_credit');
  const [rejectionReason, setRejectionReason] = useState('');

  // Mutations
  const inspectMutation = useInspectReturnMutation();
  const refundMutation = useApproveRefundMutation();
  const restockMutation = useRestockItemMutation();
  const rejectMutation = useRejectReturnMutation();

  if (!record) return null;

  // Handle Inspection Form Submit
  const handleInspectSubmit = (variables: {
    condition: InspectionCondition;
    notes: string;
    photoName?: string;
    photoUrl?: string;
  }) => {
    inspectMutation.mutate(
      {
        returnId: record.id,
        condition: variables.condition,
        notes: variables.notes,
        photoName: variables.photoName,
        photoUrl: variables.photoUrl,
      },
      {
        onSuccess: () => {
          onActionSuccess(`Logged quality inspection successfully for case ${record.id}.`);
        },
      }
    );
  };

  // Handle Refund Submit
  const handleRefundSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    refundMutation.mutate(
      {
        returnId: record.id,
        refundMethod,
        refundAmount: record.value,
      },
      {
        onSuccess: () => {
          setShowRefundForm(false);
          onActionSuccess(`Refund of ${formatCurrency(record.value)} approved successfully for order ${record.originalOrderId}.`);
          onClose();
        },
      }
    );
  };

  // Handle Restock Submit
  const handleRestockSubmit = () => {
    if (confirm('Are you sure you want to restock this product to primary inventory?')) {
      restockMutation.mutate(record.id, {
        onSuccess: () => {
          onActionSuccess(`Inventory updated! Product under return ${record.id} is restocked.`);
          onClose();
        },
      });
    }
  };

  // Handle Reject Submit
  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectionReason.trim()) return;

    rejectMutation.mutate(
      {
        returnId: record.id,
        rejectionReason,
      },
      {
        onSuccess: () => {
          setShowRejectForm(false);
          setRejectionReason('');
          onActionSuccess(`Return claim rejected for order ${record.originalOrderId}.`);
          onClose();
        },
      }
    );
  };

  return (
    <SlideOverDrawer
      isOpen={isOpen}
      onClose={onClose}
      title={`Return Case Audit - ${record.id}`}
    >
      <div className="space-y-6 text-left">
        {/* Case Info details card */}
        <div className="p-4 bg-gray-50 border border-gray-100 rounded-2xl space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400 font-bold uppercase tracking-wider">Case Type</span>
            <Badge 
              className={cn(
                'scale-95 text-[10px]',
                record.type === 'customer_return' 
                  ? 'bg-blue-50 text-blue-700 border-blue-150' 
                  : 'bg-orange-50 text-orange-700 border-orange-150'
              )}
            >
              {record.type === 'customer_return' ? 'Customer Return' : 'RTO (Return to Origin)'}
            </Badge>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400 font-bold uppercase tracking-wider">Original Order</span>
            <span className="font-extrabold text-primary-950 font-mono">{record.originalOrderId}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400 font-bold uppercase tracking-wider">Invoice Value</span>
            <span className="font-black text-gray-800">{formatCurrency(record.value)}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400 font-bold uppercase tracking-wider">Courier Track</span>
            <span className="font-semibold text-gray-600 flex items-center gap-1">
              <Truck className="h-3.5 w-3.5 text-gray-400" /> {record.courier}
            </span>
          </div>
        </div>

        {/* Reason / Comments block */}
        <div className="space-y-2">
          <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            Flagged Reason
          </h5>
          <div className="p-4 border border-gray-100 rounded-2xl bg-white space-y-2.5">
            <div className="text-xs font-bold text-gray-900 leading-snug">
              {record.reason}
            </div>
            {record.customerComments && (
              <p className="text-[11px] text-gray-500 font-semibold italic bg-gray-50 p-2.5 rounded-xl border border-gray-100/50 leading-relaxed">
                "{record.customerComments}"
              </p>
            )}
          </div>
        </div>

        {/* Reverse Logistics tracking timeline */}
        <div className="space-y-4">
          <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            Reverse Shipping Journey
          </h5>
          
          <div className="relative pl-6 border-l-2 border-gray-100 space-y-5 ml-3 font-semibold text-xs text-left">
            {record.trackingTimeline.map((node, idx) => (
              <div key={idx} className="relative">
                {/* Timeline Bullet */}
                <span className={cn(
                  'absolute -left-9 top-0.5 p-1 rounded-full border flex items-center justify-center bg-white z-10',
                  node.done 
                    ? 'border-emerald-300 text-emerald-600 bg-emerald-50' 
                    : 'border-gray-200 text-gray-400'
                )}>
                  {node.done ? <Check className="h-3 w-3 stroke-3" /> : <Circle className="h-3 w-3 fill-gray-200" />}
                </span>

                <div>
                  <span className="text-[10px] font-bold text-gray-400 block">{node.date}</span>
                  <span className={cn('block mt-0.5', node.done ? 'text-primary-950 font-bold' : 'text-gray-450')}>{node.status}</span>
                  <span className="text-[9px] font-semibold text-gray-400 block mt-1 leading-none">{node.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Panel: Quality Inspection Checklist */}
        {record.status === 'Received' && (
          <InspectionChecklist
            returnId={record.id}
            onInspectSubmit={handleInspectSubmit}
            isSubmitting={inspectMutation.isPending}
          />
        )}

        {/* Details audit box once inspected */}
        {record.inspection && (
          <div className="p-4 bg-gray-50 border border-gray-100 rounded-2xl space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-gray-150/40 text-xs">
              <span className="font-bold text-primary-950">Logged Inspection Audit</span>
              <Badge variant={record.inspection.condition === 'Good' || record.inspection.condition === 'Unopened' ? 'success' : 'error'}>
                {record.inspection.condition}
              </Badge>
            </div>
            
            <p className="text-xs text-gray-650 font-semibold leading-relaxed italic">
              "{record.inspection.notes}"
            </p>

            {record.inspection.photoUrl && (
              <div className="pt-2">
                <span className="text-[9px] font-bold text-gray-400 uppercase block mb-1.5">Evidence photo</span>
                <img 
                  src={record.inspection.photoUrl} 
                  alt="Audit attachment" 
                  className="max-h-24 object-cover rounded-xl border border-gray-100"
                />
              </div>
            )}

            <div className="pt-2 border-t border-gray-150/40 text-[9px] text-gray-400 font-bold flex justify-between">
              <span>Auditor: {record.inspection.inspectedBy}</span>
              <span>Date: {record.inspection.inspectedDate}</span>
            </div>
          </div>
        )}

        {/* Action Panel: Refund/Restock/Reject decisions */}
        {record.status === 'Inspected' && !showRefundForm && !showRejectForm && (
          <div className="space-y-3 pt-2">
            <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              Settlement Operations
            </h5>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => setShowRefundForm(true)}
                disabled={refundMutation.isPending || restockMutation.isPending || rejectMutation.isPending}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all outline-hidden shadow-xs shrink-0"
              >
                <DollarSign className="h-4 w-4" /> Refund
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={handleRestockSubmit}
                disabled={refundMutation.isPending || restockMutation.isPending || rejectMutation.isPending}
                className="bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all outline-hidden shadow-xs shrink-0"
              >
                {restockMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <PackageCheck className="h-4 w-4" />
                )}
                <span>Restock</span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => setShowRejectForm(true)}
                disabled={refundMutation.isPending || restockMutation.isPending || rejectMutation.isPending}
                className="bg-white border border-gray-150 hover:bg-gray-50 text-rose-600 text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all outline-hidden shadow-xs shrink-0"
              >
                <X className="h-4 w-4" /> Reject Claim
              </motion.button>
            </div>
          </div>
        )}

        {/* Refund Form Area */}
        {showRefundForm && (
          <form onSubmit={handleRefundSubmit} className="p-4 bg-emerald-50/20 border border-emerald-200/50 rounded-2xl text-left space-y-4">
            <h5 className="text-xs font-bold text-emerald-950 flex items-center gap-1">
              <DollarSign className="h-4.5 w-4.5" /> Configure Customer Refund
            </h5>
            
            <div className="flex flex-col gap-1.5 text-xs">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Refund Method</label>
              <select
                value={refundMethod}
                onChange={(e) => setRefundMethod(e.target.value as RefundMethod)}
                className="w-full bg-white border border-gray-150 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-gray-700 shadow-xs focus:ring-1 focus:ring-emerald-500 focus:outline-hidden"
              >
                <option value="wallet_credit">Refund to Virtual Wallet (Instant Credits)</option>
                <option value="original_payment">Original Payment Method (Gateway Refund)</option>
              </select>
            </div>

            <div className="flex justify-between text-xs font-semibold">
              <span className="text-gray-400">Total Refund Payout</span>
              <span className="font-extrabold text-primary-950">{formatCurrency(record.value)}</span>
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1 py-2 text-xs border border-emerald-100"
                onClick={() => setShowRefundForm(false)}
                disabled={refundMutation.isPending}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 py-2 text-xs bg-emerald-600 hover:bg-emerald-700"
                disabled={refundMutation.isPending}
              >
                {refundMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Refunding...
                  </>
                ) : (
                  'Confirm Refund'
                )}
              </Button>
            </div>
          </form>
        )}

        {/* Rejection Form Area */}
        {showRejectForm && (
          <form onSubmit={handleRejectSubmit} className="p-4 bg-rose-50/20 border border-rose-200/50 rounded-2xl text-left space-y-4">
            <h5 className="text-xs font-bold text-rose-950 flex items-center gap-1">
              <AlertTriangle className="h-4.5 w-4.5 text-rose-500" /> Reject Return Claim
            </h5>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Rejection Reason</label>
              <textarea
                placeholder="Explain why the return claim is rejected (e.g. damaged by user, product used)..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="w-full bg-white border border-gray-150 rounded-xl p-3 text-xs font-semibold text-gray-700 shadow-xs focus:ring-1 focus:ring-rose-500 focus:outline-hidden min-h-16"
                disabled={rejectMutation.isPending}
                required
              />
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1 py-2 text-xs border border-rose-100"
                onClick={() => setShowRejectForm(false)}
                disabled={rejectMutation.isPending}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 py-2 text-xs bg-rose-600 hover:bg-rose-700"
                disabled={rejectMutation.isPending || !rejectionReason.trim()}
              >
                {rejectMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Rejecting...
                  </>
                ) : (
                  'Confirm Reject'
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </SlideOverDrawer>
  );
};
