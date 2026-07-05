import React, { useState, useMemo } from 'react';
import { 
  Coins, 
  Hourglass, 
  CheckCircle2, 
  CalendarClock,
  RotateCw,
  AlertCircle
} from 'lucide-react';
import { useGetCODOverview, useGetRemittances } from './services/codService';
import { StatCard } from './components/StatCard';
import { DiscrepancyBanner } from './components/DiscrepancyBanner';
import { RemittanceTable } from './RemittanceTable';
import { formatCurrency } from '@/utils/formatCurrency';
import { Button } from '@/components/ui/Button';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * When customers pay cash on delivery, the courier company collects that cash 
 * and is supposed to pay it back to the business on a regular schedule. 
 * This module lets businesses track exactly how much cash they're owed, 
 * see when they'll receive it, and immediately spot if a courier has paid 
 * less than expected — so nothing gets lost in the process.
 * ============================================================================
 */

export const CODDashboard: React.FC = () => {
  // Query Filters state
  const [filters, setFilters] = useState({
    courier: '',
    status: '',
    startDate: '',
    endDate: '',
  });

  // Fetch COD Statistics
  const { 
    data: overview, 
    isLoading: isOverviewLoading, 
    isError: isOverviewError,
    refetch: refetchOverview 
  } = useGetCODOverview();

  // Fetch Remittance records
  const { 
    data: remittances, 
    isLoading: isRemittanceLoading, 
    isError: isRemittanceError,
    refetch: refetchRemittances 
  } = useGetRemittances(filters);

  // Banner visibility state
  const [isBannerDismissed, setIsBannerDismissed] = useState(false);

  // Reset all search parameter filters
  const handleClearFilters = () => {
    setFilters({
      courier: '',
      status: '',
      startDate: '',
      endDate: '',
    });
  };

  // Identify discrepancies in the loaded database
  const discrepancyDetails = useMemo(() => {
    if (!remittances) return { count: 0, difference: 0 };
    
    // Scan all remittances to identify any gaps where received cash < expected cash
    const partials = remittances.filter(rem => rem.status === 'Partial' || rem.receivedAmount < rem.expectedAmount);
    const count = partials.length;
    const difference = partials.reduce((acc, rem) => acc + (rem.expectedAmount - rem.receivedAmount), 0);
    
    return { count, difference };
  }, [remittances]);

  const handleRetry = () => {
    refetchOverview();
    refetchRemittances();
  };

  const isBannerVisible = !isBannerDismissed && discrepancyDetails.count > 0;

  if (isOverviewError || isRemittanceError) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="h-14 w-14 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 border border-rose-100 shadow-sm">
          <AlertCircle className="h-7 w-7" />
        </div>
        <div className="space-y-1">
          <h3 className="font-heading font-extrabold text-lg text-primary-950">Failed to load COD Ledger</h3>
          <p className="text-sm text-gray-500 max-w-sm">Please check your internet connection or dashboard credentials and try again.</p>
        </div>
        <Button onClick={handleRetry} className="flex items-center gap-1.5 px-5 py-2.5">
          <RotateCw className="h-4 w-4" /> Retry Connection
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0 flex items-center gap-2">
            COD Cash Ledger & Payouts
          </h1>
          <p className="text-sm text-gray-500 font-medium">Audit cash-on-delivery collections, verify courier remittance invoices, and track weekly bank transfers.</p>
        </div>
      </div>

      {/* Top row: 4 stat cards in a grid (responsive: 4 cols desktop, 2 cols tablet, 1 col mobile) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total COD Collected"
          value={overview?.totalCollected || 0}
          formatter={(val) => formatCurrency(val)}
          subtext="Lifetime cash received from delivered orders"
          icon={<Coins className="h-5 w-5" />}
          isLoading={isOverviewLoading}
        />

        <StatCard
          title="Pending Remittance"
          value={overview?.pendingRemittance || 0}
          formatter={(val) => formatCurrency(val)}
          subtext="Owed cash currently in transit with couriers"
          icon={<Hourglass className="h-5 w-5" />}
          isLoading={isOverviewLoading}
        />

        <StatCard
          title="Last Remittance"
          value={overview?.lastRemittanceAmount || 0}
          formatter={(val) => formatCurrency(val)}
          subtext={overview ? `Transferred successfully on ${overview.lastRemittanceDate}` : ''}
          icon={<CheckCircle2 className="h-5 w-5" />}
          isLoading={isOverviewLoading}
        />

        <StatCard
          title="Next Payout Countdown"
          value={0}
          formatter={() => ''}
          subtext="Estimated payout time to linked bank account"
          icon={<CalendarClock className="h-5 w-5" />}
          isCountdown={true}
          countdownDate={overview?.nextExpectedRemittanceDate}
          isLoading={isOverviewLoading}
        />
      </div>

      {/* Discrepancy Banner Alert (Dismissible slide-down) */}
      <DiscrepancyBanner
        isVisible={isBannerVisible}
        discrepancyCount={discrepancyDetails.count}
        totalDifference={discrepancyDetails.difference}
        onDismiss={() => setIsBannerDismissed(true)}
      />

      {/* Main Content: Remittance Table and Filters */}
      <RemittanceTable
        data={remittances || []}
        isLoading={isRemittanceLoading}
        filters={filters}
        setFilters={setFilters}
        onClearFilters={handleClearFilters}
      />
    </div>
  );
};
