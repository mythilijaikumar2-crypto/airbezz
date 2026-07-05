import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, HelpCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/utils/formatCurrency';

interface DiscrepancyBannerProps {
  isVisible: boolean;
  discrepancyCount: number;
  totalDifference: number;
  onDismiss: () => void;
}

export const DiscrepancyBanner: React.FC<DiscrepancyBannerProps> = ({
  isVisible,
  discrepancyCount,
  totalDifference,
  onDismiss,
}) => {
  const navigate = useNavigate();

  const handleRaiseQuery = () => {
    const subject = encodeURIComponent(`COD Remittance Discrepancy Dispute`);
    const message = encodeURIComponent(
      `Hi Support team,\n\nI noticed an active discrepancy of ${formatCurrency(
        totalDifference
      )} across ${discrepancyCount} remittance cycle(s) in my COD Management ledger.\n\nPlease help review these transaction records.`
    );
    navigate(`/dashboard/support?subject=${subject}&message=${message}`);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ height: 0, opacity: 0, y: -20 }}
          animate={{ 
            height: 'auto', 
            opacity: 1, 
            y: 0,
            transition: { 
              height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.25, delay: 0.05 },
              y: { duration: 0.3, ease: 'easeOut' }
            }
          }}
          exit={{ 
            height: 0, 
            opacity: 0, 
            y: -15,
            transition: {
              height: { duration: 0.3, ease: 'easeInOut' },
              opacity: { duration: 0.15 },
              y: { duration: 0.2, ease: 'easeIn' }
            }
          }}
          className="w-full overflow-hidden"
        >
          <div className="mb-6 p-4.5 bg-gradient-to-r from-amber-50 to-rose-50 border border-amber-200/60 rounded-2xl shadow-premium relative flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-200 text-amber-600 shrink-0">
                <AlertTriangle className="h-5 w-5 animate-pulse" />
              </div>
              <div className="text-left">
                <h4 className="font-heading font-extrabold text-sm text-primary-950 flex items-center gap-1.5">
                  Remittance Discrepancy Warning
                </h4>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed mt-1">
                  We detected <span className="text-rose-600 font-bold">{discrepancyCount} case(s)</span> where the actual cash transferred by couriers was less than the expected collection value. Underpaid deficit total: <span className="text-rose-600 font-bold">{formatCurrency(totalDifference)}</span>.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 self-end md:self-center">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRaiseQuery}
                className="bg-white border-amber-200 text-amber-700 hover:bg-amber-50 hover:text-amber-800 text-xs font-bold py-1.5 px-3 flex items-center gap-1 shadow-xs transition-colors shrink-0"
              >
                <HelpCircle className="h-4 w-4" /> Raise Query <ArrowRight className="h-3 w-3" />
              </Button>
              <button
                onClick={onDismiss}
                className="p-1.5 rounded-xl hover:bg-black/5 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer outline-hidden shrink-0"
                aria-label="Dismiss banner"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
