import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  RotateCcw, 
  TrendingUp, 
  Percent, 
  Coins, 
  ArrowRightLeft, 
  Sparkles, 
  AlertCircle,
  CheckCircle2,
  X
} from 'lucide-react';
import { 
  useGetReturns, 
  useGetReturnStats, 
  useGetRTOTrendData 
} from './services/returnsService';
import { RTOTrendChart } from './components/RTOTrendChart';
import { ReturnsTable } from './ReturnsTable';
import { ReturnDetailDrawer } from './components/ReturnDetailDrawer';
import type { ReturnRecord } from './types/returns.types';
import { StatCard } from '@/features/ndr-management/components/StatCard';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * Not every shipment goes smoothly — sometimes customers send products back, 
 * and sometimes couriers can't deliver and send the package back to the 
 * business. This module tracks both types of returns in one place, from the 
 * moment they're sent back until the business inspects the item and decides 
 * to refund the customer or put the product back in stock — plus it shows if 
 * RTOs are trending up, which can point to delivery or address problems worth 
 * fixing.
 * ============================================================================
 */

export const ReturnsDashboard: React.FC = () => {
  // Query filters state
  const [filters, setFilters] = useState({
    type: '',
    status: '',
  });

  // Drawer & Toast states
  const [selectedRecord, setSelectedRecord] = useState<ReturnRecord | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // TanStack Query Hooks
  const { data: stats, isLoading: isStatsLoading, refetch: refetchStats } = useGetReturnStats();
  const { data: list, isLoading: isListLoading, refetch: refetchList } = useGetReturns(filters);
  const { data: trendData, isLoading: isTrendLoading } = useGetRTOTrendData();

  const handleOpenDetails = (record: ReturnRecord) => {
    setSelectedRecord(record);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedRecord(null);
  };

  // Callback to trigger when inspection/refund operations succeed
  const handleActionSuccess = (message: string) => {
    setToastMessage(message);
    refetchList();
    refetchStats();

    // Auto-dismiss toast after 4s
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <div className="flex flex-col gap-6 text-left relative min-h-[calc(100vh-10rem)]">
      {/* Toast Alert pop-in notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-full px-4"
          >
            <div className="bg-emerald-600 border border-emerald-500 text-white p-3.5 rounded-2xl flex items-center justify-between gap-3.5 shadow-2xl">
              <div className="flex items-center gap-2.5 min-w-0">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-100" />
                <p className="text-xs font-bold leading-relaxed truncate text-left">
                  {toastMessage}
                </p>
              </div>
              <button
                onClick={() => setToastMessage(null)}
                className="p-1 rounded-lg hover:bg-emerald-500 text-emerald-100 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header section */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">
          Return & RTO Management Desk
        </h1>
        <p className="text-sm text-gray-500 font-medium">Track buyer-initiated returns, coordinate courier RTO returns, conduct product audits, and trigger client refunds.</p>
      </div>

      {/* Top dashboard layout grid: Left side is 4 stats, Right side is Trend Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Left Side: 2x2 grid of stat cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <StatCard
            title="Total Returns"
            value={stats?.totalReturnsThisMonth || 0}
            subtext="Combined return shipments logged this month"
            icon={<RotateCcw className="h-5 w-5" />}
            isLoading={isStatsLoading}
          />

          <StatCard
            title="RTO Return Rate"
            value={stats?.rtoRate || 0}
            isPercentage={true}
            subtext="Ratio of undelivered cargo return packages"
            icon={<TrendingUp className="h-5 w-5" />}
            isLoading={isStatsLoading}
          />

          <StatCard
            title="Customer Return Rate"
            value={stats?.customerReturnRate || 0}
            isPercentage={true}
            subtext="Rate of buyer-requested parcel returns"
            icon={<Percent className="h-5 w-5" />}
            isLoading={isStatsLoading}
          />

          <StatCard
            title="Refunded Volume"
            value={stats?.totalRefunded || 0}
            subtext="Excess charges refunded to client ledger wallets"
            icon={<Coins className="h-5 w-5" />}
            isLoading={isStatsLoading}
          />
        </div>

        {/* Right Side: Trend Line Chart */}
        <div>
          <RTOTrendChart data={trendData || []} isLoading={isTrendLoading} />
        </div>
      </div>

      {/* Ledger Table Section */}
      <ReturnsTable
        data={list || []}
        isLoading={isListLoading}
        onOpenDetails={handleOpenDetails}
        filters={filters}
        setFilters={setFilters}
      />

      {/* Slide-over details & actions auditor */}
      <ReturnDetailDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        record={selectedRecord}
        onActionSuccess={handleActionSuccess}
      />
    </div>
  );
};
