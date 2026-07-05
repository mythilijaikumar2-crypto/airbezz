import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Ruler, AlertCircle, ArrowRight } from 'lucide-react';
import type { WeightDiscrepancyRecord } from '../types/dispute.types';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/utils/cn';

interface ComparisonCardProps {
  record: WeightDiscrepancyRecord;
  className?: string;
}

export const ComparisonCard: React.FC<ComparisonCardProps> = ({
  record,
  className,
}) => {
  const isWeightDiffer = record.declaredWeight !== record.chargedWeight;
  const isLengthDiffer = record.declaredLength !== record.chargedLength;
  const isWidthDiffer = record.declaredWidth !== record.chargedWidth;
  const isHeightDiffer = record.declaredHeight !== record.chargedHeight;
  const isDimDiffer = isLengthDiffer || isWidthDiffer || isHeightDiffer;

  return (
    <div className={cn('space-y-5 text-left', className)}>
      {/* Cost discrepancy summary banner */}
      <div className="p-4 bg-amber-50/50 border border-amber-200/50 rounded-2xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 border border-amber-200/25">
            <AlertCircle className="h-4.5 w-4.5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Charged Excess Deficit</span>
            <span className="text-sm font-extrabold text-primary-950 block mt-0.5">
              Courier charged extra due to weight/size inflation.
            </span>
          </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">Extra Cost</span>
          <span className="text-lg font-black text-rose-600 block mt-0.5">
            +{formatCurrency(record.extraAmount)}
          </span>
        </div>
      </div>

      {/* Comparison Grid (Declared vs Charged) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Declared values card */}
        <div className="p-5 border border-gray-100 rounded-2xl bg-gray-50/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 text-gray-200/60 pointer-events-none">
            <Scale className="h-16 w-16" />
          </div>
          
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-white border border-gray-200 px-2 py-0.5 rounded-md">
            1. Declared (By You)
          </span>

          <div className="mt-5 space-y-4 relative z-10">
            {/* Declared weight */}
            <div className="flex justify-between items-center pb-2.5 border-b border-gray-100">
              <span className="text-xs text-gray-500 font-semibold flex items-center gap-1.5">
                <Scale className="h-4 w-4 text-gray-400" /> Charged Weight
              </span>
              <span className="text-sm font-extrabold text-primary-950">
                {record.declaredWeight.toFixed(2)} kg
              </span>
            </div>

            {/* Declared dimensions */}
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500 font-semibold flex items-center gap-1.5">
                <Ruler className="h-4 w-4 text-gray-400" /> Package Size
              </span>
              <span className="text-sm font-bold text-gray-700">
                {record.declaredLength} × {record.declaredWidth} × {record.declaredHeight} cm
              </span>
            </div>
          </div>
        </div>

        {/* Courier charged values card */}
        <div className="p-5 border border-amber-200/50 rounded-2xl bg-amber-50/20 relative overflow-hidden ring-1 ring-amber-100">
          <div className="absolute top-0 right-0 p-3 text-amber-500/5 pointer-events-none">
            <Scale className="h-16 w-16" />
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200/40 px-2 py-0.5 rounded-md">
              2. Charged (By Courier)
            </span>
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase">Diff:</span>
              {/* Animated weight diff badge */}
              <motion.span
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.15 }}
                className="text-[10px] font-extrabold bg-rose-50 text-rose-700 border border-rose-200/60 rounded px-1.5 py-0.5"
              >
                +{record.difference.toFixed(2)} kg
              </motion.span>
            </div>
          </div>

          <div className="mt-5 space-y-4 relative z-10">
            {/* Courier charged weight */}
            <div className="flex justify-between items-center pb-2.5 border-b border-amber-100/50">
              <span className="text-xs text-gray-500 font-semibold flex items-center gap-1.5">
                <Scale className="h-4 w-4 text-gray-400" /> Charged Weight
              </span>
              <span className={cn(
                'text-sm font-black',
                isWeightDiffer ? 'text-rose-600 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-lg' : 'text-gray-700'
              )}>
                {record.chargedWeight.toFixed(2)} kg
              </span>
            </div>

            {/* Courier charged dimensions */}
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500 font-semibold flex items-center gap-1.5">
                <Ruler className="h-4 w-4 text-gray-400" /> Package Size
              </span>
              <span className={cn(
                'text-sm font-bold',
                isDimDiffer ? 'text-rose-600 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-lg' : 'text-gray-700'
              )}>
                {record.chargedLength} × {record.chargedWidth} × {record.chargedHeight} cm
              </span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Visual arrow pointer detailing path direction */}
      <div className="flex justify-center items-center py-2 text-xs font-bold text-gray-400 gap-1.5 uppercase tracking-widest">
        <span>Compare Declared</span>
        <ArrowRight className="h-4 w-4" />
        <span className="text-amber-600">Spot Mismatch</span>
        <ArrowRight className="h-4 w-4" />
        <span>Dispute Charge</span>
      </div>
    </div>
  );
};
