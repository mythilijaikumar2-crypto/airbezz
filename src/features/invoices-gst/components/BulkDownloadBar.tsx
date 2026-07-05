import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, Loader2, Sparkles } from 'lucide-react';
import type { Invoice } from '../types/invoice.types';
import { triggerBulkInvoiceDownload } from '../services/invoiceService';
import { Button } from '@/components/ui/Button';

interface BulkDownloadBarProps {
  selectedInvoices: Invoice[];
  onClearSelection: () => void;
  onDownloadComplete: () => void;
}

export const BulkDownloadBar: React.FC<BulkDownloadBarProps> = ({
  selectedInvoices,
  onClearSelection,
  onDownloadComplete,
}) => {
  const [isCompiling, setIsCompiling] = useState(false);
  const [compileProgress, setCompileProgress] = useState(0);

  const handleDownload = () => {
    setIsCompiling(true);
    setCompileProgress(0);

    // Simulate combined ZIP compilation progress (0 to 100%)
    const interval = setInterval(() => {
      setCompileProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsCompiling(false);
            setCompileProgress(0);
            
            // Trigger actual download
            triggerBulkInvoiceDownload(selectedInvoices);
            onDownloadComplete();
          }, 300);
          return 100;
        }
        return prev + 25; // 25% increments
      });
    }, 300);
  };

  const count = selectedInvoices.length;

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-lg w-full px-4"
        >
          <div className="bg-slate-900 border border-slate-800 text-white px-5 py-4 rounded-3xl shadow-2xl flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              {/* Count announce for screen readers */}
              <div className="text-left" aria-live="polite">
                <span className="text-xs font-heading font-black block">
                  {count} {count === 1 ? 'Invoice Selected' : 'Invoices Selected'}
                </span>
                <span className="text-[10px] text-gray-400 font-semibold block mt-0.5 leading-none">
                  Click download to generate a combined tax statement package.
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={onClearSelection}
                  disabled={isCompiling}
                  className="p-1 rounded-lg hover:bg-slate-800 text-gray-400 hover:text-white transition-colors cursor-pointer outline-hidden"
                  aria-label="Cancel invoice selections"
                >
                  <X className="h-4.5 w-4.5" />
                </button>

                <Button
                  size="sm"
                  onClick={handleDownload}
                  disabled={isCompiling}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-1.5 px-3 rounded-xl flex items-center gap-1.5 text-xs shadow-md shadow-primary-500/10 shrink-0"
                >
                  {isCompiling ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Compiling...
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" /> Download Statement
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Active compilation progress bar */}
            <AnimatePresence>
              {isCompiling && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-1 overflow-hidden"
                >
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-linear-to-r from-primary-500 to-secondary-500 rounded-full"
                      style={{ width: `${compileProgress}%` }}
                      transition={{ duration: 0.2 }}
                    />
                  </div>
                  <div className="flex justify-between text-[8px] font-bold text-gray-500 uppercase tracking-widest leading-none mt-1">
                    <span>Compressing statement attachments</span>
                    <span>{compileProgress}%</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
