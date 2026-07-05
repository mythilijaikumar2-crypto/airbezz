import React, { useState, useMemo } from 'react';
import { 
  AlertCircle, 
  CheckCircle2, 
  TrendingUp, 
  Clock, 
  RotateCw,
  Calendar,
  FileText,
  Loader2
} from 'lucide-react';
import { 
  useGetNDRStats, 
  useGetNDRs,
  useBulkReattemptMutation,
  useBulkRTOMutation
} from './services/ndrService';
import { StatCard } from './components/StatCard';
import { ReasonAnalyticsChart } from './components/ReasonAnalyticsChart';
import { ContactLogDrawer } from './components/ContactLogDrawer';
import { BulkActionBar } from './components/BulkActionBar';
import { NDRTable } from './NDRTable';
import type { NDRRecord } from './types/ndr.types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * Sometimes a courier tries to deliver a package but can't — the customer 
 * wasn't home, the address was wrong, or they refused it. This module shows 
 * businesses every failed delivery in one place, lets them quickly schedule 
 * another attempt or send it back, and shows patterns over time — like if 
 * "customer not available" keeps happening in a certain area, so they can 
 * fix the root cause instead of losing sales.
 * ============================================================================
 */

export const NDRDashboard: React.FC = () => {
  // Filters state
  const [filters, setFilters] = useState({
    courier: '',
    status: '',
    reason: '',
  });

  // Selection tracking
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  // Row success dismissal animations tracking
  const [dismissingIds, setDismissingIds] = useState<string[]>([]);

  // Drawer & Modal control states
  const [contactNdr, setContactNdr] = useState<NDRRecord | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isBulkReattemptOpen, setIsBulkReattemptOpen] = useState(false);

  // Bulk re-attempt form inputs
  const [bulkPreferredDate, setBulkPreferredDate] = useState('');
  const [bulkCourierNote, setBulkCourierNote] = useState('');

  // Queries
  const { data: stats, isLoading: isStatsLoading, isError: isStatsError, refetch: refetchStats } = useGetNDRStats();
  const { data: ndrs, isLoading: isNdrsLoading, isError: isNdrsError, refetch: refetchNdrs } = useGetNDRs(filters);

  // Mutations
  const bulkReattemptMutation = useBulkReattemptMutation();
  const bulkRtoMutation = useBulkRTOMutation();

  // Reset Filters handler
  const handleClearFilters = () => {
    setFilters({ courier: '', status: '', reason: '' });
    setSelectedIds([]);
  };

  // Trigger row success fade out (e.g. green tint -> fade out)
  const triggerSuccessAnimation = (id: string) => {
    // Add row ID to dismissing list
    setDismissingIds(prev => [...prev, id]);
    // Remove from active selections
    setSelectedIds(prev => prev.filter(selId => selId !== id));

    // Clear after animation duration matches (800ms)
    setTimeout(() => {
      setDismissingIds(prev => prev.filter(selId => selId !== id));
      refetchNdrs();
      refetchStats();
    }, 850);
  };

  // Bulk Re-attempt Submit
  const handleBulkReattemptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIds.length === 0 || !bulkPreferredDate) return;

    bulkReattemptMutation.mutate(
      {
        orderIds: selectedIds,
        preferredDate: bulkPreferredDate,
        courierNote: bulkCourierNote.trim() || undefined,
      },
      {
        onSuccess: (ids) => {
          // Play dismissal animations on all processed rows
          setDismissingIds(prev => [...prev, ...ids]);
          setSelectedIds([]);
          setIsBulkReattemptOpen(false);
          setBulkPreferredDate('');
          setBulkCourierNote('');

          setTimeout(() => {
            setDismissingIds(prev => prev.filter(dId => !ids.includes(dId)));
            refetchNdrs();
            refetchStats();
          }, 850);
        },
      }
    );
  };

  // Bulk RTO Confirmation
  const handleBulkRTO = () => {
    if (selectedIds.length === 0) return;
    if (confirm(`Are you sure you want to mark these ${selectedIds.length} orders as RTO (Return to Origin)?`)) {
      bulkRtoMutation.mutate(selectedIds, {
        onSuccess: (ids) => {
          setDismissingIds(prev => [...prev, ...ids]);
          setSelectedIds([]);

          setTimeout(() => {
            setDismissingIds(prev => prev.filter(dId => !ids.includes(dId)));
            refetchNdrs();
            refetchStats();
          }, 850);
        },
      });
    }
  };

  const handleOpenContactLog = (ndr: NDRRecord) => {
    setContactNdr(ndr);
    setIsContactOpen(true);
  };

  const handleCloseContactLog = () => {
    setIsContactOpen(false);
    setContactNdr(null);
  };

  const handleRetry = () => {
    refetchStats();
    refetchNdrs();
  };

  // Extract unique filters from loaded NDRs
  const filterOptions = useMemo(() => {
    if (!ndrs) return { couriers: [], reasons: [] };
    const couriers = Array.from(new Set(ndrs.map(n => n.courier)));
    const reasons = Array.from(new Set(ndrs.map(n => n.reason)));
    return { couriers, reasons };
  }, [ndrs]);

  if (isStatsError || isNdrsError) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="h-14 w-14 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 border border-rose-100 shadow-sm">
          <AlertCircle className="h-7 w-7" />
        </div>
        <div className="space-y-1">
          <h3 className="font-heading font-extrabold text-lg text-primary-950">Failed to load NDR Desk</h3>
          <p className="text-sm text-gray-500 max-w-sm">Please inspect your network status or dashboard permissions and retry.</p>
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
          Non-Delivery Reports (NDR) Desk
        </h1>
        <p className="text-sm text-gray-500 font-medium">Verify courier delivery failures, take customer re-attempt feedback actions, and analyze failure causes.</p>
      </div>

      {/* Top metrics: 4 stats cards in grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Actionable NDRs"
          value={stats?.activeNdrs || 0}
          subtext="Undelivered orders awaiting merchant instructions"
          icon={<AlertCircle className="h-5 w-5" />}
          isLoading={isStatsLoading}
        />

        <StatCard
          title="Resolved This Week"
          value={stats?.resolvedThisWeek || 0}
          subtext="Successfully re-attempted or reconciled orders"
          icon={<CheckCircle2 className="h-5 w-5" />}
          isLoading={isStatsLoading}
        />

        <StatCard
          title="Re-attempt Success Rate"
          value={stats?.reattemptSuccessRate || 0}
          isPercentage={true}
          subtext="Ratio of rescheduled deliveries that succeed"
          icon={<TrendingUp className="h-5 w-5" />}
          isLoading={isStatsLoading}
        />

        <StatCard
          title="Avg Resolution Time"
          value={1.4}
          subtext="Average days from failure alert to delivery"
          icon={<Clock className="h-5 w-5" />}
          isLoading={isStatsLoading}
        />
      </div>

      {/* Main body layouts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-start">
        {/* Table & Filters (takes 3 cols on xl, 2 cols on lg, full on tablet) */}
        <div className="lg:col-span-2 xl:col-span-3 space-y-6">
          
          {/* Quick Filters Row */}
          <div className="p-4 bg-white/70 backdrop-blur-md border border-gray-100 shadow-glass rounded-2xl flex flex-wrap gap-4 items-center">
            {/* Courier dropdown */}
            <div className="flex flex-col gap-1 text-left min-w-[130px]">
              <span className="text-[10px] font-bold text-gray-400 uppercase">Courier</span>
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

            {/* Status Selector */}
            <div className="flex flex-col gap-1 text-left min-w-[130px]">
              <span className="text-[10px] font-bold text-gray-400 uppercase">Status</span>
              <select
                value={filters.status}
                onChange={(e) => setFilters(p => ({ ...p, status: e.target.value }))}
                className="bg-white border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold text-gray-600 focus:outline-hidden"
              >
                <option value="">All Statuses</option>
                <option value="Action Required">Needs Action</option>
                <option value="Re-attempt Scheduled">Scheduled</option>
                <option value="RTO Initiated">RTO Initiated</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            {/* Reason selector */}
            <div className="flex flex-col gap-1 text-left min-w-[150px]">
              <span className="text-[10px] font-bold text-gray-400 uppercase">Failure Reason</span>
              <select
                value={filters.reason}
                onChange={(e) => setFilters(p => ({ ...p, reason: e.target.value }))}
                className="bg-white border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold text-gray-600 focus:outline-hidden"
              >
                <option value="">All Reasons</option>
                <option value="Customer not available">Customer not available</option>
                <option value="Address incorrect">Address incorrect</option>
                <option value="Refused to accept">Refused to accept</option>
                <option value="Pincode unserviceable">Pincode unserviceable</option>
                <option value="Delivery delayed">Delivery delayed</option>
              </select>
            </div>

            {/* Reset buttons */}
            {(filters.courier || filters.status || filters.reason) && (
              <button
                onClick={handleClearFilters}
                className="text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors mt-4 self-center ml-auto cursor-pointer outline-hidden"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* NDR Table */}
          {ndrs?.length === 0 ? (
            <Card isHoverable={false} className="py-16 text-center bg-white/70 border border-gray-100 shadow-glass flex flex-col items-center justify-center">
              <div className="h-16 w-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 mb-4">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-lg text-primary-950">No NDR alerts require your attention</h3>
                <p className="text-sm text-gray-400 mt-1 max-w-sm">All deliveries are currently on track or resolved successfully. Positive job!</p>
              </div>
            </Card>
          ) : (
            <NDRTable
              data={ndrs || []}
              isLoading={isNdrsLoading}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              onOpenContactLog={handleOpenContactLog}
              onSuccessAnimation={triggerSuccessAnimation}
              dismissingIds={dismissingIds}
            />
          )}
        </div>

        {/* Reason Chart (takes 1 col) */}
        <div className="lg:col-span-1">
          <ReasonAnalyticsChart data={ndrs || []} isLoading={isNdrsLoading} />
        </div>
      </div>

      {/* Sticky Bulk Action Footer Bar */}
      <BulkActionBar
        selectedCount={selectedIds.length}
        onClearSelection={() => setSelectedIds([])}
        onBulkReattempt={() => setIsBulkReattemptOpen(true)}
        onBulkRTO={handleBulkRTO}
        isSubmitting={bulkReattemptMutation.isPending || bulkRtoMutation.isPending}
      />

      {/* Slide-over drawer for contact log */}
      <ContactLogDrawer
        isOpen={isContactOpen}
        onClose={handleCloseContactLog}
        ndr={contactNdr}
      />

      {/* BULK RE-ATTEMPT MODAL DIALOG */}
      {isBulkReattemptOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full border border-gray-100 shadow-2xl p-6 text-left">
            <h3 className="font-heading font-extrabold text-lg text-primary-950 mb-1 flex items-center gap-1.5">
              <Calendar className="h-5 w-5 text-primary-600" /> Bulk Schedule Re-attempt
            </h3>
            <p className="text-xs text-gray-400 mb-4">
              Reschedule delivery parameters for <span className="font-bold text-primary-600">{selectedIds.length}</span> selected shipments.
            </p>

            <form onSubmit={handleBulkReattemptSubmit} className="flex flex-col gap-4">
              {/* Preferred Date */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-gray-400" /> Preferred Delivery Date
                </label>
                <input
                  type="date"
                  value={bulkPreferredDate}
                  onChange={(e) => setBulkPreferredDate(e.target.value)}
                  className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-700 focus:outline-hidden focus:ring-1 focus:ring-primary-500"
                  required
                  disabled={bulkReattemptMutation.isPending}
                />
              </div>

              {/* Note to Courier */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5 text-gray-400" /> Note to Courier Agent (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Call customer before delivery, Deliver after 2 PM"
                  value={bulkCourierNote}
                  onChange={(e) => setBulkCourierNote(e.target.value)}
                  className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2 text-xs font-semibold text-gray-700 focus:outline-hidden focus:ring-1 focus:ring-primary-500"
                  disabled={bulkReattemptMutation.isPending}
                />
              </div>

              <div className="flex gap-3 mt-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1 py-2.5" 
                  onClick={() => setIsBulkReattemptOpen(false)}
                  disabled={bulkReattemptMutation.isPending}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1 py-2.5 flex items-center justify-center gap-1"
                  disabled={bulkReattemptMutation.isPending}
                >
                  {bulkReattemptMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Rescheduling...
                    </>
                  ) : (
                    'Reschedule All'
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
