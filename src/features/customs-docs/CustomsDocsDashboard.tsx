import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Search, Globe, Calculator } from 'lucide-react';
import { InvoiceGeneratorTab } from './tabs/InvoiceGeneratorTab';
import { HSCodeLookupTab } from './tabs/HSCodeLookupTab';
import { CountryRequirementsTab } from './tabs/CountryRequirementsTab';
import { DutyEstimatorTab } from './tabs/DutyEstimatorTab';
import { cn } from '@/utils/cn';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * Shipping internationally requires specific paperwork that domestic shipping 
 * doesn't — commercial invoices, HS codes for customs classification, and 
 * country-specific requirements. This module generates the correct documents 
 * automatically, helps businesses find the right classification codes for 
 * their products, and shows what's needed for each destination country — 
 * reducing the chance of shipments getting stuck or rejected at customs.
 * ============================================================================
 */

type TabKey = 'invoice' | 'hs-lookup' | 'requirements' | 'duty';

interface TabItem {
  key: TabKey;
  label: string;
  icon: React.ReactNode;
  component: React.ComponentType;
}

export const CustomsDocsDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('invoice');
  const tabRefs = useRef<Record<TabKey, HTMLButtonElement | null>>({
    invoice: null,
    'hs-lookup': null,
    requirements: null,
    duty: null,
  });

  const tabs: TabItem[] = [
    { key: 'invoice', label: 'Commercial Invoice', icon: <FileText className="h-4 w-4" />, component: InvoiceGeneratorTab },
    { key: 'hs-lookup', label: 'HS Tariff Lookup', icon: <Search className="h-4 w-4" />, component: HSCodeLookupTab },
    { key: 'requirements', label: 'Country Rules', icon: <Globe className="h-4 w-4" />, component: CountryRequirementsTab },
    { key: 'duty', label: 'Duty Estimator', icon: <Calculator className="h-4 w-4" />, component: DutyEstimatorTab },
  ];

  const currentTabIdx = tabs.findIndex(t => t.key === activeTab);

  // WAI-ARIA tab keyboard navigation (ArrowLeft & ArrowRight)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    let nextIdx = currentTabIdx;
    
    if (e.key === 'ArrowRight') {
      nextIdx = (currentTabIdx + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (currentTabIdx - 1 + tabs.length) % tabs.length;
    } else {
      return; // Ignore other keys
    }

    e.preventDefault();
    const nextTabKey = tabs[nextIdx].key;
    setActiveTab(nextTabKey);
    
    // Focus the selected button for accessibility
    setTimeout(() => {
      tabRefs.current[nextTabKey]?.focus();
    }, 50);
  };

  const ActiveComponent = tabs[currentTabIdx].component;

  return (
    <div className="flex flex-col gap-6 text-left relative min-h-[calc(100vh-10rem)]">
      {/* Header section */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">
          Cross-Border Customs Center
        </h1>
        <p className="text-sm text-gray-500 font-medium">Verify international shipping documentation rules, find tariff codes, estimate border duties, and generate invoices.</p>
      </div>

      {/* Tab bar header list - responsive scrollable strip with keyboard events */}
      <div 
        role="tablist" 
        aria-label="Customs Documentation Options"
        onKeyDown={handleKeyDown}
        className="w-full border-b border-gray-150 flex overflow-x-auto scrollbar-none gap-2 shrink-0 py-1"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              ref={el => { tabRefs.current[tab.key] = el; }}
              role="tab"
              aria-selected={active}
              aria-controls={`tabpanel-${tab.key}`}
              id={`tab-${tab.key}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'pb-3.5 px-4.5 text-xs font-bold border-b-2 transition-all cursor-pointer outline-hidden whitespace-nowrap flex items-center gap-1.5',
                active 
                  ? 'border-primary-500 text-primary-900' 
                  : 'border-transparent text-gray-400 hover:text-gray-600 hover:border-gray-200'
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panel Content Box - with horizontal slide & fade transitions */}
      <div 
        id={`tabpanel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="flex-1 mt-1 min-h-[480px]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="w-full"
          >
            <ActiveComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
