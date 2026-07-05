import React, { useState, useMemo } from 'react';
import { 
  Scale, 
  Coins, 
  TrendingDown, 
  CheckCircle2, 
  RotateCw,
  AlertCircle,
  FileSpreadsheet,
  HelpCircle,
  ShieldCheck
} from 'lucide-react';
import { 
  useGetDiscrepancies, 
  useGetDisputeStats 
} from './services/disputeService';
import { StatCard } from './components/StatCard';
import { DisputeTable } from './DisputeTable';
import { RaiseDisputeModal } from './components/RaiseDisputeModal';
import type { WeightDiscrepancyRecord } from './types/dispute.types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * Courier companies sometimes charge extra by claiming a package weighs more 
 * than what the business declared when booking. This module automatically 
 * flags those mismatches, lets the business submit proof (photos, invoices) 
 * to dispute the extra charge, and tracks the dispute until it's resolved — 
 * helping recover money that was incorrectly charged.
 * ============================================================================
 */

export const WeightDisputeDashboard: React.FC = () => {
  // Query filters state
  const [filters, setFilters] = useState({
    courier: '',
    status: '',
  });

  // Modal open states
  const [activeNdrForDispute, setActiveNdrForDispute] = useState<WeightDiscrepancyRecord | null>(null);
  const [isDisputeModalOpen, setIsDisputeModalOpen] = useState(false);

  // Queries
  const { data: stats, isLoading: isStatsLoading, isError: isStatsError, refetch: refetchStats } = useGetDisputeStats();
  const { data: list, isLoading: isListLoading, isError: isListError, refetch: refetchList } = useGetDiscrepancies(filters);

  // Reset Filters handler
  const handleClearFilters = () => {
    setFilters({ courier: '', status: '' });
  };

  const handleOpenDisputeModal = (record: WeightDiscrepancyRecord) => {
    setActiveNdrForDispute(record);
    setIsDisputeModalOpen(true);
  };

  const handleCloseDisputeModal = () => {
    setIsDisputeModalOpen(false);
    setActiveNdrForDispute(null);
  };

  const handleDisputeSuccess = (orderId: string) => {
    // Invalidate queries is handled in mutation onSuccess, but let's refresh local list
    refetchList();
    refetchStats();
  };

  const handleRetry = () => {
    refetchStats();
    refetchList();
  };

  const hasActiveFilters = filters.courier || filters.status;

  if (isStatsError || isListError) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="h-14 w-14 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 border border-rose-100 shadow-sm">
          <AlertCircle className="h-7 w-7" />
        </div>
        <div className="space-y-1">
          <h3 className="font-heading font-extrabold text-lg text-primary-950">Failed to load Weight Disputes</h3>
          <p className="text-sm text-gray-500 max-w-sm">Please check your network status or database credentials and try again.</p>
        </div>
        <Button onClick={handleRetry} className="flex items-center gap-1.5 px-5 py-2.5">
          <RotateCw className="h-4 w-4" /> Retry Connection
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 text-left relative min-h-[calc(100vh-10rem)]">
      {/* Header section */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">
          Weight Discrepancy Dispute Ledger
        </h1>
        <p className="text-sm text-gray-500 font-medium">Audit differences between your declared weights and courier-billed weights, raise disputes, and recover excess charges.</p>
      </div>

      {/* Top summary stats: 4 cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Disputes Raised"
          value={stats?.totalDisputes || 0}
          subtext="Total dispute cases submitted for courier audit"
          icon={<Scale className="h-5 w-5" />}
          isLoading={isStatsLoading}
        />

        <StatCard
          title="Disputed Amount"
          value={stats?.totalAmountDisputed || 0}
          isCurrency={true}
          subtext="Total amount locked in active challenges"
          icon={<Coins className="h-5 w-5" />}
          isLoading={isStatsLoading}
        />

        <StatCard
          title="Recovered Refunds"
          value={stats?.totalRefunded || 0}
          isCurrency={true}
          subtext="Amount successfully credited back to wallet ledger"
          icon={<TrendingDown className="h-5 w-5" />}
          isLoading={isStatsLoading}
        />

        <StatCard
          title="Dispute Success Rate"
          value={stats?.successRate || 0}
          isPercentage={true}
          subtext="Ratio of resolved disputes in your favor"
          icon={<ShieldCheck className="h-5 w-5" />}
          isLoading={isStatsLoading}
        />
      </div>

      {/* Filter panel */}
      <div className="p-4 bg-white/70 backdrop-blur-md border border-gray-100 shadow-glass rounded-2xl flex flex-wrap gap-4 items-center">
        {/* Courier selector */}
        <div className="flex flex-col gap-1 text-left min-w-[140px]">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Courier Agency</span>
          <select
            value={filters.courier}
            onChange={(e) => setFilters(p => ({ ...p, courier: e.target.value }))}
            className="bg-white border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold text-gray-600 focus:outline-hidden"
          >
            <option value="">All Couriers</option>
            <option value="Delhivery">Delhivery</option>
            <option value="FedEx Global">FedEx Global</option>
            <option value="DHL Express">DHL Express</option>
            <option value="Blue Dart">Blue Dart</option>
          </select>
        </div>

        {/* Status selector */}
        <div className="flex flex-col gap-1 text-left min-w-[140px]">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Dispute Status</span>
          <select
            value={filters.status}
            onChange={(e) => setFilters(p => ({ ...p, status: e.target.value }))}
            className="bg-white border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold text-gray-600 focus:outline-hidden"
          >
            <option value="">All Statuses</option>
            <option value="Not Disputed">Not Disputed</option>
            <option value="Under Review">Under Review</option>
            <option value="Resolved - Refunded">Refunded</option>
            <option value="Resolved - Rejected">Rejected</option>
          </select>
        </div>

        {/* Reset filters */}
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors mt-4 self-center ml-auto cursor-pointer outline-hidden"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Main Table Content */}
      {list?.length === 0 ? (
        <Card isHoverable={false} className="py-16 text-center bg-white/70 border border-gray-100 shadow-glass flex flex-col items-center justify-center">
          <div className="h-16 w-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 mb-4">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          {hasActiveFilters ? (
            <div>
              <h3 className="font-heading font-extrabold text-lg text-primary-950">No discrepancies match your filters</h3>
              <p className="text-sm text-gray-400 mt-1 max-w-sm">Try selecting a different status filter or clearing active fields.</p>
              <Button onClick={handleClearFilters} size="sm" className="mt-4">
                Clear Filters
              </Button>
            </div>
          ) : (
            <div>
              <h3 className="font-heading font-extrabold text-lg text-primary-950">No weight discrepancies found</h3>
              <p className="text-sm text-gray-400 mt-1 max-w-sm">All shipments match the declared weights and sizes. Great booking catalog precision!</p>
            </div>
          )}
        </Card>
      ) : (
        <DisputeTable
          data={list || []}
          isLoading={isListLoading}
          onRaiseDispute={handleOpenDisputeModal}
        />
      )}

      {/* Multi-step raise dispute form modal */}
      <RaiseDisputeModal
        isOpen={isDisputeModalOpen}
        onClose={handleCloseDisputeModal}
        record={activeNdrForDispute}
        onSuccess={handleDisputeSuccess}
      />
    </div>
  );
};
