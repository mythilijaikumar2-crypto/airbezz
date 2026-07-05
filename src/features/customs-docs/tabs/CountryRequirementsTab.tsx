import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Check, AlertCircle, Sparkles, CheckSquare, Square } from 'lucide-react';
import { countryRequirementsList } from '../constants/countryRequirements';
import type { CountryRequirementItem } from '../types/customs.types';
import { Card } from '@/components/ui/Card';
import { cn } from '@/utils/cn';

export const CountryRequirementsTab: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState('DE'); // Germany/EU default
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>({});

  // Reset completion state on country change
  useEffect(() => {
    setCompletedItems({});
  }, [selectedCountry]);

  // Find requirements for selected country
  const currentRequirement = useMemo(() => {
    return countryRequirementsList.find(c => c.countryCode === selectedCountry);
  }, [selectedCountry]);

  const checklist = currentRequirement?.checklist || [];

  const handleToggle = (id: string) => {
    setCompletedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Calculate progress details
  const totalCount = checklist.length;
  const completedCount = checklist.filter(item => !!completedItems[item.id]).length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const isAllDone = totalCount > 0 && completedCount === totalCount;

  // Checkmark SVG draw animation
  const checkmarkPath = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { type: 'spring', stiffness: 250, damping: 18 }
    }
  } as any;

  return (
    <div className="space-y-6 text-left max-w-2xl mx-auto">
      {/* Country Selector Header */}
      <div className="p-5 glass-panel border border-white/40 shadow-glass rounded-3xl space-y-4">
        <div>
          <h4 className="font-heading font-extrabold text-sm text-primary-950">
            Destination Country Requirements
          </h4>
          <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
            Select your cargo's destination country to inspect import documentation compliance rules and local clearances checklists.
          </p>
        </div>

        {/* Dropdown Select */}
        <div className="flex flex-col gap-1.5 text-left">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Destination Country</label>
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="w-full bg-white border border-gray-150 rounded-2xl px-4 py-3 text-xs font-bold text-gray-700 shadow-xs focus:ring-1 focus:ring-primary-500 focus:outline-hidden cursor-pointer"
          >
            {countryRequirementsList.map(c => (
              <option key={c.countryCode} value={c.countryCode}>
                {c.countryName} ({c.countryCode})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Checklist Card */}
      {currentRequirement && (
        <Card isHoverable={false} className="p-6 bg-white border border-gray-100 shadow-glass rounded-3xl space-y-5">
          {/* Header & Status Progress */}
          <div className="flex justify-between items-center pb-3 border-b border-gray-50 gap-4">
            <div>
              <h5 className="font-heading font-extrabold text-sm text-primary-950 flex items-center gap-1.5">
                <Globe className="h-4.5 w-4.5 text-primary-500" />
                {currentRequirement.countryName} Checklist
              </h5>
              <span className="text-[10px] font-bold text-gray-400 mt-0.5 block leading-none">
                Ensure compliance before creating logistics shipping labels
              </span>
            </div>
            
            <div className="text-right">
              <span className="text-[10px] font-extrabold text-gray-400 block uppercase">Progress</span>
              <span className="text-xs font-black text-primary-500 mt-0.5 block">
                {completedCount} of {totalCount} completed
              </span>
            </div>
          </div>

          {/* Smooth progress bar */}
          <div className="w-full h-1.5 bg-gray-150 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>

          {/* Checklist list */}
          <div className="space-y-4 pt-1">
            {checklist.map((item) => {
              const checked = !!completedItems[item.id];
              return (
                <div
                  key={item.id}
                  onClick={() => handleToggle(item.id)}
                  className={cn(
                    'p-3.5 border rounded-2xl flex items-start gap-3.5 cursor-pointer select-none transition-all duration-300',
                    checked 
                      ? 'border-emerald-200 bg-emerald-50/5' 
                      : 'border-gray-50 hover:bg-gray-50/50 hover:border-gray-250/30 bg-gray-50/10'
                  )}
                >
                  {/* Custom Checkbox circle with path-draw checkmark */}
                  <div className="pt-0.5 shrink-0">
                    <div className={cn(
                      'h-5 w-5 rounded-md border flex items-center justify-center transition-all',
                      checked 
                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-xs' 
                        : 'border-gray-300 bg-white hover:border-primary-500'
                    )}>
                      <AnimatePresence initial={false}>
                        {checked && (
                          <motion.svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-3 w-3"
                          >
                            <motion.path
                              d="M20 6L9 17l-5-5"
                              variants={checkmarkPath}
                              initial="hidden"
                              animate="visible"
                              exit="hidden"
                            />
                          </motion.svg>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Label Text info */}
                  <div className="text-left">
                    <span className={cn(
                      'text-xs font-bold block leading-tight',
                      checked ? 'text-gray-400 line-through' : 'text-gray-700'
                    )}>
                      {item.label}
                      {item.isRequired && (
                        <span className="text-[9px] font-black text-rose-500 border border-rose-200 bg-rose-50 rounded px-1.5 py-0.25 ml-1.5 uppercase inline-block">
                          Required
                        </span>
                      )}
                    </span>
                    <span className="text-[10px] font-semibold text-gray-400 block mt-1.5 leading-relaxed">
                      {item.helperText}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Celebratory Banner slide down overlay when 100% done */}
          <AnimatePresence>
            {isAllDone && (
              <motion.div
                initial={{ height: 0, opacity: 0, scale: 0.95 }}
                animate={{ 
                  height: 'auto', 
                  opacity: 1, 
                  scale: 1,
                  transition: { type: 'spring', stiffness: 260, damping: 20 }
                }}
                exit={{ height: 0, opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                className="overflow-hidden"
              >
                <div className="p-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center gap-2.5 text-emerald-800 shadow-sm mt-2">
                  <div className="p-1.5 rounded-lg bg-emerald-500 text-white shrink-0">
                    <Sparkles className="h-4 w-4 animate-spin-slow" />
                  </div>
                  <div className="text-left">
                    <span className="text-xs font-heading font-black block">All Documentation Checks Complete!</span>
                    <span className="text-[10px] font-semibold text-emerald-600 block mt-0.5 leading-none">
                      Your commercial invoice is ready for international border clearance.
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      )}
    </div>
  );
};
