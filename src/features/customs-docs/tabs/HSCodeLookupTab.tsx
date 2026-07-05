import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Copy, Check, Sparkles, AlertCircle, Clock } from 'lucide-react';
import { useHSLookupQuery } from '../services/hsCodeService';
import type { HSCodeEntry } from '../types/customs.types';
import { Card } from '@/components/ui/Card';
import { cn } from '@/utils/cn';

export const HSCodeLookupTab: React.FC = () => {
  const [search, setSearch] = useState('');
  const [recentCodes, setRecentCodes] = useState<HSCodeEntry[]>([
    { code: '6109.10.00', description: 'Cotton T-shirts, singlets, and tank tops', category: 'Apparel', dutyRate: 12.0 },
    { code: '8517.13.00', description: 'Smartphones and other cellular network handsets', category: 'Electronics', dutyRate: 2.5 },
    { code: '3304.99.30', description: 'Moisturizers, anti-aging face creams, and skin lotions', category: 'Cosmetics', dutyRate: 5.5 }
  ]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Search query fetching
  const { data: results, isLoading } = useHSLookupQuery(search);

  // Copy code handler
  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1500);

    // Optionally append to recents if not there
    const matched = results?.find(r => r.code === code);
    if (matched && !recentCodes.some(r => r.code === code)) {
      setRecentCodes(prev => [matched, ...prev.slice(0, 2)]);
    }
  };

  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const cardVariants = {
    hidden: { y: 15, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="space-y-6 text-left max-w-3xl mx-auto">
      {/* Search Input Card */}
      <div className="p-5 glass-panel border border-white/40 shadow-glass rounded-3xl space-y-4">
        <div>
          <h4 className="font-heading font-extrabold text-sm text-primary-950">
            Harmonized Tariff (HS) Code Lookup
          </h4>
          <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
            Search goods descriptions to find the 6-to-8 digit customs classification code and standard import duty rates.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative flex items-center">
          <Search className="absolute left-4 h-4.5 w-4.5 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search e.g. T-shirt, laptop, lip balm..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-gray-150 rounded-2xl pl-11 pr-4 py-3 text-xs font-bold text-gray-700 shadow-xs focus:outline-hidden focus:ring-1 focus:ring-primary-500"
          />
        </div>

        {/* Recently used codes */}
        <div className="space-y-2 pt-1">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> Recently Used Codes
          </span>
          <div className="flex flex-wrap gap-2">
            {recentCodes.map((item) => (
              <button
                key={item.code}
                onClick={() => setSearch(item.category)}
                className="bg-white border border-gray-100/80 hover:border-primary-100 hover:bg-primary-50/20 px-3.5 py-2 rounded-xl text-xs font-bold text-gray-600 transition-all flex items-center gap-1.5 shadow-xs cursor-pointer outline-hidden"
              >
                <span className="font-mono text-primary-600 font-extrabold">{item.code}</span>
                <span className="text-gray-400">({item.category})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center gap-1.5 px-1">
        <Sparkles className="h-4.5 w-4.5 text-primary-500" />
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Classification Suggestions</span>
      </div>

      {/* Results panel list */}
      <div className="relative min-h-[160px]">
        {isLoading ? (
          /* Search loading state skeletons */
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="p-4 bg-white/40 border border-gray-150 animate-pulse rounded-2xl flex justify-between h-20">
                <div className="space-y-2 w-2/3">
                  <div className="h-4 bg-gray-200/80 rounded w-1/4" />
                  <div className="h-3 bg-gray-200/80 rounded w-3/4" />
                </div>
                <div className="h-8 w-8 bg-gray-200/80 rounded-lg" />
              </div>
            ))}
          </div>
        ) : !results || results.length === 0 ? (
          /* Empty Suggestion State */
          <div className="py-12 border border-gray-100 rounded-3xl bg-white/50 text-center flex flex-col items-center justify-center">
            <div className="h-12 w-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 mb-3">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h4 className="font-heading font-extrabold text-sm text-primary-950">No Matches Found</h4>
            <p className="text-xs text-gray-400 font-semibold mt-1 max-w-xs leading-relaxed">
              We couldn't locate tariff codes matching "{search}". Try searching broader terms like "textile", "charger", or "beauty".
            </p>
          </div>
        ) : (
          /*suggestion list with staggered animations */
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-3.5"
          >
            {results.map((item) => {
              const isCopied = copiedCode === item.code;
              return (
                <motion.div
                  key={item.code}
                  variants={cardVariants}
                  onClick={() => handleCopy(item.code)}
                  className={cn(
                    'p-4 bg-white border rounded-2xl flex items-center justify-between gap-4 transition-all shadow-sm hover-lift cursor-pointer hover:border-primary-100',
                    isCopied ? 'border-emerald-300 bg-emerald-50/5 ring-1 ring-emerald-300/10' : 'border-gray-100'
                  )}
                >
                  <div className="text-left space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-extrabold text-primary-950 bg-gray-100 px-2 py-0.5 rounded border border-gray-250/20">
                        {item.code}
                      </span>
                      <span className="text-[10px] font-bold bg-primary-50 text-primary-600 border border-primary-100/50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 font-semibold leading-relaxed truncate">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <span className="text-[9px] font-bold text-gray-400 block uppercase">Duty Rate</span>
                      <span className="text-xs font-black text-emerald-600 block mt-0.5">
                        {item.dutyRate === 0 ? 'Duty Free' : `${item.dutyRate.toFixed(1)}%`}
                      </span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy(item.code);
                      }}
                      className={cn(
                        'p-2.5 rounded-xl border transition-all flex items-center justify-center cursor-pointer outline-hidden',
                        isCopied 
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                          : 'bg-gray-50 border-gray-100 text-gray-400 hover:text-primary-600 hover:bg-primary-50/50 hover:border-primary-100'
                      )}
                      title="Copy code to clipboard"
                    >
                      {isCopied ? <Check className="h-4 w-4 stroke-[2.5]" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </div>
  );
};
