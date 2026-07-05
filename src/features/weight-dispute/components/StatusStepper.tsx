import React from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, AlertCircle } from 'lucide-react';
import type { DisputeStatus } from '../types/dispute.types';
import { cn } from '@/utils/cn';

interface StatusStepperProps {
  status: DisputeStatus;
  disputedDate?: string;
  resolutionDate?: string;
  className?: string;
}

export const StatusStepper: React.FC<StatusStepperProps> = ({
  status,
  disputedDate,
  resolutionDate,
  className,
}) => {
  if (status === 'Not Disputed') return null;

  // Define steps
  // 0: Submitted, 1: Under Review, 2: Resolved
  let currentStep = 0;
  if (status === 'Under Review') currentStep = 1;
  else if (status.startsWith('Resolved')) currentStep = 2;

  const steps = [
    { label: 'Submitted', desc: disputedDate ? `On ${disputedDate}` : 'Dispute raised' },
    { label: 'Under Review', desc: 'Awaiting courier audit' },
    { 
      label: status === 'Resolved - Rejected' ? 'Rejected' : 'Resolved', 
      desc: resolutionDate ? `On ${resolutionDate}` : 'Refund decision' 
    },
  ];

  const getStepIcon = (index: number) => {
    const isCompleted = currentStep > index || (currentStep === 2 && index === 2);
    const isActive = currentStep === index && status !== 'Resolved - Refunded' && status !== 'Resolved - Rejected';

    if (isCompleted) {
      if (index === 2 && status === 'Resolved - Rejected') {
        return <AlertCircle className="h-4.5 w-4.5 text-rose-600" />;
      }
      return <Check className="h-4.5 w-4.5 text-emerald-600" />;
    }

    if (isActive) {
      return <Clock className="h-4.5 w-4.5 text-amber-600 animate-spin-slow" />;
    }

    return <span className="text-xs font-bold text-gray-400">{index + 1}</span>;
  };

  return (
    <div className={cn('p-4.5 bg-gray-50/40 border border-gray-100 rounded-2xl text-left space-y-4', className)}>
      <div className="flex justify-between items-center pb-2 border-b border-gray-100/50">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
          Dispute Tracking Stepper
        </span>
        
        {/* Estimated resolution date */}
        {status === 'Under Review' && (
          <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/30 flex items-center gap-1">
            <Clock className="h-3 w-3 shrink-0" /> Est. resolution: 3-5 business days
          </span>
        )}
        
        {status === 'Resolved - Refunded' && (
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/30">
            Resolved: Refund Approved
          </span>
        )}

        {status === 'Resolved - Rejected' && (
          <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200/30">
            Resolved: Dispute Rejected
          </span>
        )}
      </div>

      {/* Stepper Node Tree */}
      <div className="relative flex items-center justify-between gap-4 py-2">
        {/* Connecting line backgrounds */}
        <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-0.5 bg-gray-200/80 -z-10" />
        
        {/* Progress fill line */}
        <div 
          className="absolute left-6 top-1/2 -translate-y-1/2 h-0.5 bg-primary-500/80 -z-10 transition-all duration-500" 
          style={{ width: `${currentStep === 0 ? '0%' : currentStep === 1 ? '50%' : '100%'}` }}
        />

        {steps.map((step, idx) => {
          const isCompleted = currentStep > idx || (currentStep === 2 && idx === 2);
          const isActive = currentStep === idx && !status.startsWith('Resolved');
          
          let ringColor = 'border-gray-200 bg-white';
          if (isCompleted) {
            ringColor = idx === 2 && status === 'Resolved - Rejected'
              ? 'border-rose-300 bg-rose-50 text-rose-600'
              : 'border-emerald-300 bg-emerald-50 text-emerald-600';
          } else if (isActive) {
            ringColor = 'border-amber-300 bg-amber-50 text-amber-600';
          }

          return (
            <div key={idx} className="flex flex-col items-center flex-1 relative">
              {/* Stepper Node Circle */}
              {isActive ? (
                // Pulse container for active step
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                  className={cn(
                    'h-9 w-9 rounded-full border-2 flex items-center justify-center shadow-sm z-10',
                    ringColor
                  )}
                >
                  {getStepIcon(idx)}
                </motion.div>
              ) : (
                <div
                  className={cn(
                    'h-9 w-9 rounded-full border-2 flex items-center justify-center shadow-xs z-10 transition-all duration-300',
                    ringColor
                  )}
                >
                  {getStepIcon(idx)}
                </div>
              )}

              {/* Labels */}
              <div className="text-center mt-2.5">
                <span className={cn(
                  'text-xs font-bold block leading-tight',
                  isActive ? 'text-amber-800' : isCompleted ? 'text-primary-950' : 'text-gray-400'
                )}>
                  {step.label}
                </span>
                <span className="text-[9px] font-semibold text-gray-400 block mt-0.5 leading-none">
                  {step.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
