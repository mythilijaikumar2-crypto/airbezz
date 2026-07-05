import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ArrowLeft, 
  ArrowRight, 
  AlertTriangle,
  Scale,
  FileText,
  Upload,
  CheckCircle,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import type { WeightDiscrepancyRecord, DisputeEvidence } from '../types/dispute.types';
import { ComparisonCard } from './ComparisonCard';
import { EvidenceUpload } from './EvidenceUpload';
import { useSubmitDisputeMutation } from '../services/disputeService';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/utils/cn';

interface RaiseDisputeModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: WeightDiscrepancyRecord | null;
  onSuccess: (orderId: string) => void;
}

// Zod schema definitions for step validation
const stepSchemas = {
  evidence: z.array(z.any()).min(1, { message: 'Please upload at least one evidence document (photo or invoice) to support your dispute.' }),
  reason: z.string().min(10, { message: 'Please provide a detailed explanation of at least 10 characters.' }),
};

// Horizontal slide animation variants
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

// SVG stroke-draw animation variants
const drawPath = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { type: 'spring', duration: 1.2, bounce: 0 },
      opacity: { duration: 0.01 }
    }
  }
} as any;

export const RaiseDisputeModal: React.FC<RaiseDisputeModalProps> = ({
  isOpen,
  onClose,
  record,
  onSuccess,
}) => {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1); // 1 = Forward, -1 = Back
  const [evidence, setEvidence] = useState<DisputeEvidence[]>([]);
  const [disputeNote, setDisputeNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [disputeId, setDisputeId] = useState('');

  const submitMutation = useSubmitDisputeMutation();

  if (!record || !isOpen) return null;

  // Navigation handlers
  const handleNext = () => {
    setErrors({});
    
    // Step 2 validation (Evidence)
    if (step === 2) {
      const result = stepSchemas.evidence.safeParse(evidence);
      if (!result.success) {
        setErrors({ evidence: result.error.issues[0].message });
        return;
      }
    }
    
    // Step 3 validation (Reason Note)
    if (step === 3) {
      const result = stepSchemas.reason.safeParse(disputeNote);
      if (!result.success) {
        setErrors({ reason: result.error.issues[0].message });
        return;
      }
    }

    setDirection(1);
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setErrors({});
    setDirection(-1);
    setStep(prev => prev - 1);
  };

  // Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step !== 4) return;

    submitMutation.mutate(
      {
        orderId: record.id,
        disputeNote,
        evidence,
      },
      {
        onSuccess: (data) => {
          setDisputeId(data.disputeId);
          setIsSubmitted(true);
          onSuccess(record.id);
        },
      }
    );
  };

  const handleModalClose = () => {
    // Lock closing during mutation submission
    if (submitMutation.isPending) return;
    
    // Reset state on close
    setStep(1);
    setEvidence([]);
    setDisputeNote('');
    setErrors({});
    setIsSubmitted(false);
    onClose();
  };

  const stepTitles = [
    'Comparison Audit',
    'Evidence Upload',
    'Dispute Reason',
    'Final Review',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={handleModalClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ 
              scale: 1, 
              opacity: 1, 
              y: 0,
              transition: { type: 'spring', damping: 25, stiffness: 220 }
            }}
            exit={{ 
              scale: 0.95, 
              opacity: 0, 
              y: 15,
              transition: { duration: 0.2 }
            }}
            className="bg-white w-full h-full sm:h-auto sm:max-w-xl sm:rounded-3xl border border-gray-100 shadow-2xl flex flex-col overflow-hidden relative z-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-6 border-b border-gray-50 bg-gray-50/50 shrink-0">
              <div>
                <h3 id="modal-title" className="font-heading font-extrabold text-sm text-primary-950">
                  Raise Charge Dispute
                </h3>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block leading-none mt-0.5">
                  Order ID: {record.id}
                </span>
              </div>
              <button
                onClick={handleModalClose}
                disabled={submitMutation.isPending}
                className="p-1.5 rounded-xl border border-gray-100 hover:bg-gray-50 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer outline-hidden disabled:opacity-40"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Stepper Progress Header */}
            {!isSubmitted && (
              <div className="bg-gray-50/20 px-6 py-3 border-b border-gray-50 shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {stepTitles.map((title, index) => {
                      const idx = index + 1;
                      const active = step === idx;
                      const done = step > idx;
                      return (
                        <div 
                          key={title}
                          className={cn(
                            'h-1.5 rounded-full transition-all duration-300',
                            active ? 'w-8 bg-primary-500' : done ? 'w-4 bg-emerald-400' : 'w-4 bg-gray-200'
                          )}
                          aria-current={active ? 'step' : undefined}
                          title={title}
                        />
                      );
                    })}
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">
                    Step {step} of 4: {stepTitles[step - 1]}
                  </span>
                </div>
              </div>
            )}

            {/* Form Content body wrapper */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col justify-between">
              {isSubmitted ? (
                /* SUCCESS SCREEN */
                <div className="text-center py-10 space-y-6 flex-1 flex flex-col justify-center">
                  <div className="flex justify-center">
                    {/* SVG stroke-draw animation checkmark */}
                    <motion.svg 
                      viewBox="0 0 100 100" 
                      className="w-20 h-20 text-emerald-500"
                    >
                      <motion.circle 
                        cx="50" 
                        cy="50" 
                        r="42" 
                        stroke="currentColor" 
                        strokeWidth="5" 
                        fill="transparent" 
                        variants={drawPath} 
                        initial="hidden" 
                        animate="visible" 
                      />
                      <motion.path 
                        d="M32 52 L45 65 L68 35" 
                        stroke="currentColor" 
                        strokeWidth="5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        fill="transparent" 
                        variants={drawPath} 
                        initial="hidden" 
                        animate="visible" 
                      />
                    </motion.svg>
                  </div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.4 }}
                    className="space-y-4 text-left sm:text-center px-4"
                  >
                    <div>
                      <h4 className="font-heading font-extrabold text-lg text-primary-950">
                        Dispute Raised Successfully
                      </h4>
                      <p className="text-xs text-gray-400 font-semibold mt-1">
                        Dispute Case ID: <span className="text-primary-600 font-extrabold font-mono text-sm">{disputeId}</span>
                      </p>
                    </div>

                    <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                      Our dispute operations team has forwarded this challenge to <span className="font-bold text-primary-900">{record.courier}</span> along with your evidence. Payout audits take 3-5 working days. You can track status directly in the dashboard ledger.
                    </p>

                    <Button 
                      type="button" 
                      className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold mt-4" 
                      onClick={handleModalClose}
                    >
                      Dismiss Case
                    </Button>
                  </motion.div>
                </div>
              ) : (
                /* WIZARD STEPS CONTENT */
                <div className="flex-1 flex flex-col justify-between">
                  <div className="relative min-h-[260px] overflow-hidden">
                    <AnimatePresence initial={false} mode="wait" custom={direction}>
                      <motion.div
                        key={step}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        className="w-full"
                      >
                        {/* STEP 1: Comparison Card */}
                        {step === 1 && (
                          <div className="space-y-4">
                            <ComparisonCard record={record} />
                          </div>
                        )}

                        {/* STEP 2: Evidence Upload */}
                        {step === 2 && (
                          <div className="space-y-4">
                            <EvidenceUpload 
                              evidence={evidence} 
                              onChange={setEvidence}
                              error={errors.evidence}
                            />
                          </div>
                        )}

                        {/* STEP 3: Dispute Note */}
                        {step === 3 && (
                          <div className="space-y-4">
                            <div className="flex flex-col gap-1.5 text-left">
                              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                                Explain the Dispute
                              </label>
                              <span className="text-[11px] text-gray-400 font-semibold block leading-relaxed mb-1">
                                Provide dimensions, packaging boxes codes, or scale values verifying the declared metrics.
                              </span>
                              <textarea
                                placeholder="Explain why the courier's claimed weight is incorrect (minimum 10 characters)..."
                                value={disputeNote}
                                onChange={(e) => setDisputeNote(e.target.value)}
                                className="w-full bg-white border border-gray-100 rounded-2xl p-4 text-xs font-semibold text-gray-700 shadow-xs focus:outline-hidden focus:ring-1 focus:ring-primary-500 min-h-36"
                                required
                              />
                              {errors.reason && (
                                <span className="text-xs font-bold text-rose-600 flex items-center gap-1 mt-1">
                                  <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {errors.reason}
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {/* STEP 4: Review Summary */}
                        {step === 4 && (
                          <div className="space-y-4 text-left">
                            <h4 className="font-heading font-extrabold text-sm text-primary-950">
                              Dispute Review Summary
                            </h4>
                            <p className="text-[11px] text-gray-400 font-semibold">
                              Double-check your parameters before submitting the dispute.
                            </p>

                            <div className="p-4 bg-gray-50 border border-gray-100 rounded-2xl space-y-3.5">
                              <div className="flex justify-between text-xs">
                                <span className="text-gray-400 font-bold uppercase tracking-wider">Order ID</span>
                                <span className="font-extrabold text-primary-950 font-mono">{record.id}</span>
                              </div>
                              <div className="flex justify-between text-xs">
                                <span className="text-gray-400 font-bold uppercase tracking-wider">Courier Agency</span>
                                <span className="font-bold text-gray-700">{record.courier}</span>
                              </div>
                              <div className="flex justify-between text-xs">
                                <span className="text-gray-400 font-bold uppercase tracking-wider">Weight Discrepancy</span>
                                <span className="font-bold text-rose-600">+{record.difference.toFixed(2)} kg</span>
                              </div>
                              <div className="flex justify-between text-xs">
                                <span className="text-gray-400 font-bold uppercase tracking-wider">Disputed Cost Deficit</span>
                                <span className="font-black text-rose-600">{formatCurrency(record.extraAmount)}</span>
                              </div>
                              <div className="flex justify-between text-xs">
                                <span className="text-gray-400 font-bold uppercase tracking-wider">Evidence Uploads</span>
                                <span className="font-bold text-gray-700">{evidence.length} File(s)</span>
                              </div>
                              <div className="pt-2.5 border-t border-gray-200/50">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                                  Your Explanation Note
                                </span>
                                <p className="text-xs text-gray-600 font-semibold bg-white p-3 border border-gray-100 rounded-xl max-h-24 overflow-y-auto leading-relaxed">
                                  {disputeNote}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Actions buttons footer */}
                  <div className="flex items-center gap-3 mt-6 pt-4 border-t border-gray-50 shrink-0">
                    {step > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleBack}
                        disabled={submitMutation.isPending}
                        className="py-2.5 px-4.5 rounded-xl text-xs font-bold border border-gray-100 flex items-center justify-center gap-1 hover:bg-gray-50"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" /> Back
                      </Button>
                    )}
                    
                    {step < 4 ? (
                      <Button
                        type="button"
                        onClick={handleNext}
                        className="flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1 ml-auto max-w-[120px]"
                      >
                        Next <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        disabled={submitMutation.isPending}
                        className="flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 ml-auto shadow-md shadow-primary-500/10"
                      >
                        {submitMutation.isPending ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Submitting Dispute...
                          </>
                        ) : (
                          'Submit Dispute'
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
