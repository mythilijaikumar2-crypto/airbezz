import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckSquare, RefreshCw, Reply, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface BulkActionBarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onBulkReattempt: () => void;
  onBulkRTO: () => void;
  isSubmitting?: boolean;
}

export const BulkActionBar: React.FC<BulkActionBarProps> = ({
  selectedCount,
  onClearSelection,
  onBulkReattempt,
  onBulkRTO,
  isSubmitting = false,
}) => {
  return (
    <AnimatePresence>
      {selectedCount > 0 && (
        <motion.div
          initial={{ y: 100, x: '-50%', opacity: 0 }}
          animate={{ 
            y: 0, 
            x: '-50%', 
            opacity: 1,
            transition: { type: 'spring', stiffness: 260, damping: 20 }
          }}
          exit={{ 
            y: 100, 
            x: '-50%', 
            opacity: 0,
            transition: { duration: 0.2, ease: 'easeIn' }
          }}
          className="fixed bottom-6 left-1/2 z-40 w-[calc(100%-2rem)] max-w-xl bg-slate-900/95 backdrop-blur-md border border-white/10 rounded-2xl py-3.5 px-4.5 shadow-2xl flex items-center justify-between gap-4 text-white"
        >
          {/* Selected count with aria-live for accessibility */}
          <div className="flex items-center gap-2.5 text-left" aria-live="polite">
            <span className="p-2 rounded-xl bg-primary-500/10 border border-primary-500/30 text-primary-400 shrink-0">
              <CheckSquare className="h-5 w-5" />
            </span>
            <div>
              <span className="font-heading font-extrabold text-sm block">
                {selectedCount} Order{selectedCount > 1 ? 's' : ''} Selected
              </span>
              <span className="text-[10px] text-slate-400 font-semibold block leading-none mt-0.5">
                Apply operations in bulk
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onBulkReattempt}
              disabled={isSubmitting}
              className="bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold py-2 px-3 rounded-xl flex items-center gap-1 cursor-pointer transition-colors outline-hidden shadow-sm shrink-0"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Re-attempt
            </button>

            <button
              onClick={onBulkRTO}
              disabled={isSubmitting}
              className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-2 px-3 rounded-xl flex items-center gap-1 cursor-pointer transition-colors outline-hidden shadow-sm shrink-0"
            >
              <Reply className="h-3.5 w-3.5" /> RTO
            </button>

            <button
              onClick={onClearSelection}
              disabled={isSubmitting}
              className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/5 transition-colors cursor-pointer outline-hidden shrink-0"
              aria-label="Clear selection"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
