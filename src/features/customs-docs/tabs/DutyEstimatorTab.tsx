import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import { Scale, ShieldAlert, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { useEstimateDutyMutation } from '../services/hsCodeService';
import type { DutyEstimateResult } from '../types/customs.types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/utils/cn';

// Count-up helper component for estimator output
const PriceCountUp: React.FC<{ value: number }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => {
    return `$${latest.toFixed(2)}`;
  });

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1], // easeOutExpo
    });
    return () => controls.stop();
  }, [value, motionValue]);

  useEffect(() => {
    return rounded.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = latest;
      }
    });
  }, [rounded]);

  return <span ref={ref}>$0.00</span>;
};

export const DutyEstimatorTab: React.FC = () => {
  const [category, setCategory] = useState('Electronics');
  const [destination, setDestination] = useState('DE');
  const [valInput, setValInput] = useState('500');
  const [result, setResult] = useState<DutyEstimateResult | null>(null);

  const estimateMutation = useEstimateDutyMutation();

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedVal = parseFloat(valInput);
    if (isNaN(parsedVal) || parsedVal <= 0) return;

    setResult(null); // Clear previous result
    estimateMutation.mutate(
      {
        category,
        destinationCountry: destination,
        declaredValue: parsedVal,
      },
      {
        onSuccess: (data) => {
          setResult(data);
        },
      }
    );
  };

  const countries = [
    { code: 'US', name: 'United States' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'DE', name: 'Germany (EU)' },
    { code: 'AU', name: 'Australia' },
    { code: 'SG', name: 'Singapore' },
    { code: 'AE', name: 'United Arab Emirates' }
  ];

  const categories = ['Electronics', 'Apparel', 'Cosmetics', 'Sports', 'Household'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start text-left max-w-4xl mx-auto">
      {/* Estimator input form card */}
      <form onSubmit={handleCalculate} className="p-5 glass-panel border border-white/40 shadow-glass rounded-3xl space-y-4">
        <div>
          <h4 className="font-heading font-extrabold text-sm text-primary-950">
            Duty & Import Tax Estimator
          </h4>
          <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
            Input package classifications and purchase values to calculate estimations of customs clearing duties.
          </p>
        </div>

        {/* Product category select */}
        <div className="flex flex-col gap-1 text-left">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Product Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-white border border-gray-150 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-gray-700 shadow-xs focus:ring-1 focus:ring-primary-500 focus:outline-hidden cursor-pointer"
            disabled={estimateMutation.isPending}
          >
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Destination country select */}
        <div className="flex flex-col gap-1 text-left">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Destination Country</label>
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full bg-white border border-gray-150 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-gray-700 shadow-xs focus:ring-1 focus:ring-primary-500 focus:outline-hidden cursor-pointer"
            disabled={estimateMutation.isPending}
          >
            {countries.map(c => (
              <option key={c.code} value={c.code}>{c.name} ({c.code})</option>
            ))}
          </select>
        </div>

        {/* Declared Cargo value */}
        <Input
          label="Declared Cargo Value ($ USD)"
          type="number"
          placeholder="e.g. 100"
          value={valInput}
          onChange={(e) => setValInput(e.target.value)}
          disabled={estimateMutation.isPending}
          required
        />

        {/* Calculate button */}
        <Button
          type="submit"
          disabled={estimateMutation.isPending || !valInput}
          className="w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-1.5 text-xs mt-2"
        >
          {estimateMutation.isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Calculating Estimates...
            </>
          ) : (
            <>
              Calculate Duty & Tax <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </Button>

        {/* Permanent disclaimer note under form */}
        <div className="p-3.5 bg-gray-50 border border-gray-100 rounded-2xl flex items-start gap-2.5 text-[10px] text-gray-400 font-medium">
          <ShieldAlert className="h-4 w-4 text-gray-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Estimates are simulated under standard customs formulas. Actual duty rates are assessed exclusively at borders by clearing agents.
          </p>
        </div>
      </form>

      {/* Result presentation card (Right side) */}
      <div className="relative min-h-[300px] flex items-stretch">
        <AnimatePresence mode="wait">
          {estimateMutation.isPending && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white/60 backdrop-blur-xs flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-200 z-10"
            >
              <Loader2 className="h-8 w-8 text-primary-500 animate-spin" />
              <span className="text-xs text-gray-400 font-bold mt-2">Assessing Customs Tariff formulas...</span>
            </motion.div>
          )}
        </AnimatePresence>

        {result ? (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="w-full p-6 bg-white border border-gray-100 rounded-3xl shadow-glass flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                  Estimates Result
                </span>
                <span className="text-[10px] font-bold text-primary-500 bg-primary-50 border border-primary-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Sparkles className="h-3 w-3 animate-pulse" /> Mock Calculation
                </span>
              </div>

              {/* Grand Total custom charges */}
              <div className="text-center py-4 bg-slate-50 border border-slate-100 rounded-2xl">
                <span className="text-[10px] font-bold text-gray-400 uppercase block">Total Customs Surcharges</span>
                <h3 className="text-2xl font-black text-rose-600 font-heading mt-1">
                  +<PriceCountUp value={result.totalCharges} />
                </h3>
                <span className="text-[9px] text-gray-400 font-semibold block mt-1">
                  Duties + Taxes combined (excl. clearance agent fees)
                </span>
              </div>

              {/* Itemized breakdowns */}
              <div className="space-y-2.5 text-xs">
                {/* Declared Value */}
                <div className="flex justify-between">
                  <span className="text-gray-400 font-semibold">Cargo Declared Value</span>
                  <span className="font-bold text-gray-700">${result.declaredValue.toFixed(2)}</span>
                </div>
                
                {/* Duty fee */}
                <div className="flex justify-between">
                  <span className="text-gray-400 font-semibold">Duty Import Fee ({result.dutyRate}%)</span>
                  <span className="font-bold text-gray-700">${result.dutyAmount.toFixed(2)}</span>
                </div>

                {/* Local VAT/GST */}
                <div className="flex justify-between">
                  <span className="text-gray-400 font-semibold">Local VAT / GST Tax ({result.taxRate}%)</span>
                  <span className="font-bold text-gray-700">${result.taxAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Disclaimer in result block */}
            <p className="text-[9px] text-gray-400 leading-relaxed font-semibold italic border-t border-gray-150/40 pt-4 mt-6">
              {result.disclaimer}
            </p>
          </motion.div>
        ) : (
          /* Initial empty result screen */
          <div className="w-full border border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center p-6 text-center text-gray-400 bg-gray-50/10">
            <Scale className="h-10 w-10 text-gray-300 mb-2 stroke-[1.5]" />
            <h4 className="font-heading font-extrabold text-sm text-primary-950">Awaiting Calculation Parameters</h4>
            <p className="text-xs text-gray-400 font-semibold mt-1 max-w-xs leading-relaxed">
              Fill in product classifications, destination boundaries, and invoice values, then click calculate to view estimated costs.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
