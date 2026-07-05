import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Key, 
  Globe, 
  BarChart3, 
  BookOpen,
  Code,
  Terminal
} from 'lucide-react';
import { APIKeysTab } from './tabs/APIKeysTab';
import { WebhooksTab } from './tabs/WebhooksTab';
import { UsageAnalyticsTab } from './tabs/UsageAnalyticsTab';
import { DocumentationTab } from './tabs/DocumentationTab';
import { cn } from '@/utils/cn';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * Larger businesses often want AIRBEEZ to talk directly to their own website 
 * or software instead of using the dashboard manually. This module gives 
 * them a secure API key to connect their systems, lets them set up automatic 
 * notifications (webhooks) when things happen — like when a shipment is 
 * delivered or a refund is processed — and shows them how much they're using 
 * the API so they can plan for growth. This turns AIRBEEZ from just a 
 * dashboard into a platform other systems can build on top of.
 * ============================================================================
 */

type DeveloperTab = 'keys' | 'webhooks' | 'usage' | 'docs';

interface TabItem {
  id: DeveloperTab;
  label: string;
  icon: React.ReactNode;
}

export const APIManagementDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DeveloperTab>('keys');
  const tabRefs = useRef<Record<DeveloperTab, HTMLButtonElement | null>>({
    keys: null,
    webhooks: null,
    usage: null,
    docs: null
  });

  const tabList: TabItem[] = [
    { id: 'keys', label: 'API Keys', icon: <Key className="h-4 w-4" /> },
    { id: 'webhooks', label: 'Webhooks', icon: <Globe className="h-4 w-4" /> },
    { id: 'usage', label: 'Usage Analytics', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'docs', label: 'Documentation', icon: <BookOpen className="h-4 w-4" /> }
  ];

  // Handle keyboard arrow key navigation across tabs
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let targetIndex = index;
    if (e.key === 'ArrowRight') {
      targetIndex = (index + 1) % tabList.length;
    } else if (e.key === 'ArrowLeft') {
      targetIndex = (index - 1 + tabList.length) % tabList.length;
    } else {
      return;
    }

    const nextTabId = tabList[targetIndex].id;
    setActiveTab(nextTabId);
    
    // Defer focus until element renders/mounts
    setTimeout(() => {
      tabRefs.current[nextTabId]?.focus();
    }, 50);

    e.preventDefault();
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'keys':
        return <APIKeysTab />;
      case 'webhooks':
        return <WebhooksTab />;
      case 'usage':
        return <UsageAnalyticsTab />;
      case 'docs':
        return <DocumentationTab />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-6 text-left relative">
      
      {/* Header title */}
      <div className="pb-1 border-b border-gray-150/40">
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0 flex items-center gap-2">
          <Code className="h-6 w-6 text-primary-500" /> Developer Desk
        </h1>
        <p className="text-sm text-gray-500 font-medium">
          Generate API keys, listen to webhook payload broadcasts, and review integration calls reports.
        </p>
      </div>

      {/* Accessible tab strip list */}
      <div className="border-b border-gray-100 flex overflow-x-auto scrollbar-none">
        <div 
          role="tablist" 
          aria-label="API Integration Tab Options"
          className="flex gap-2 pb-0.5"
        >
          {tabList.map((tab, idx) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`${tab.id}-panel`}
                id={`${tab.id}-tab`}
                ref={el => { tabRefs.current[tab.id] = el; }}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={cn(
                  'flex items-center gap-1.5 px-4 py-3 text-xs font-bold transition-all border-b-2 whitespace-nowrap cursor-pointer focus:outline-hidden',
                  isActive 
                    ? 'border-primary-500 text-primary-600' 
                    : 'border-transparent text-gray-450 hover:text-gray-600 hover:border-gray-200'
                )}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content panel with transition crossfades */}
      <div 
        role="tabpanel" 
        id={`${activeTab}-panel`} 
        aria-labelledby={`${activeTab}-tab`}
        className="min-h-[300px]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
          >
            {renderActiveTab()}
          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
};
export default APIManagementDashboard;
