import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  Calendar, 
  ChevronRight, 
  Filter, 
  RefreshCw, 
  AlertTriangle,
  FileSpreadsheet,
  XCircle,
  Clock,
  CheckCircle,
  Truck
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { ExpandableTable } from './components/ExpandableTable';
import type { RemittanceRecord, ShipmentCODDetail, RemittanceStatus } from './types/cod.types';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/utils/cn';

interface RemittanceTableProps {
  data: RemittanceRecord[];
  isLoading: boolean;
  onClearFilters: () => void;
  filters: {
    courier: string;
    status: string;
    startDate: string;
    endDate: string;
  };
  setFilters: React.Dispatch<React.SetStateAction<{
    courier: string;
    status: string;
    startDate: string;
    endDate: string;
  }>>;
}

export const RemittanceTable: React.FC<RemittanceTableProps> = ({
  data,
  isLoading,
  onClearFilters,
  filters,
  setFilters,
}) => {
  // Mobile accordion state
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});

  const toggleMobileRow = (id: string) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Courier list helper
  const couriersList = ['DHL Express', 'FedEx Global', 'Delhivery', 'Blue Dart'];

  // Status badge selector
  const getStatusBadge = (status: RemittanceStatus) => {
    switch (status) {
      case 'Paid':
        return (
          <Badge variant="success" className="flex items-center gap-1">
            <CheckCircle className="h-3 w-3 shrink-0" />
            <span>Paid</span>
          </Badge>
        );
      case 'Pending':
        return (
          <Badge variant="warning" className="flex items-center gap-1">
            <Clock className="h-3 w-3 shrink-0" />
            <span>Pending</span>
          </Badge>
        );
      case 'Delayed':
        return (
          <Badge variant="error" className="flex items-center gap-1">
            <AlertTriangle className="h-3 w-3 shrink-0" />
            <span>Delayed</span>
          </Badge>
        );
      case 'Partial':
        return (
          <Badge className="bg-orange-50 text-orange-700 border border-orange-200/50 flex items-center gap-1">
            <AlertTriangle className="h-3 w-3 shrink-0" />
            <span>Partial</span>
          </Badge>
        );
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  // CSV Report Export Generator
  const handleExportCSV = () => {
    if (data.length === 0) return;

    const headers = [
      'Remittance ID',
      'Date',
      'Courier',
      'UTR Reference',
      'Shipments Count',
      'Expected Amount',
      'Received Amount',
      'Status',
      'Shipment ID',
      'Order ID',
      'Customer',
      'Expected COD',
      'Collected COD',
      'Surcharge Fee',
      'Net Payable',
      'Shipment Status'
    ];

    const rows = data.flatMap(rem => 
      rem.shipments.map(ship => [
        rem.id,
        rem.date,
        rem.courier,
        rem.referenceNumber,
        rem.shipmentsCount,
        rem.expectedAmount,
        rem.receivedAmount,
        rem.status,
        ship.shipmentId,
        ship.orderId,
        ship.customerName,
        ship.expectedAmount,
        ship.collectedAmount,
        ship.surcharge,
        ship.netPayable,
        ship.status
      ])
    );

    // CSV formulation
    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' 
      + [headers.join(','), ...rows.map(row => row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `AIRBEEZ_COD_Reconciliation_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter handlers
  const handleStatusChange = (status: string) => {
    setFilters(prev => ({ ...prev, status: prev.status === status ? '' : status }));
  };

  const handleCourierChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters(prev => ({ ...prev, courier: e.target.value }));
  };

  const hasActiveFilters = filters.courier || filters.status || filters.startDate || filters.endDate;

  // Desktop Table Columns
  const tableColumns = [
    { 
      key: 'date', 
      header: 'Date', 
      render: (row: RemittanceRecord) => <span className="font-bold text-gray-700">{row.date}</span> 
    },
    { 
      key: 'courier', 
      header: 'Courier', 
      render: (row: RemittanceRecord) => (
        <span className="font-semibold text-primary-950 flex items-center gap-1.5">
          <Truck className="h-4 w-4 text-gray-400" />
          {row.courier}
        </span>
      )
    },
    { 
      key: 'shipmentsCount', 
      header: 'Shipments', 
      render: (row: RemittanceRecord) => <span className="text-gray-500 font-semibold">{row.shipmentsCount}</span> 
    },
    { 
      key: 'expectedAmount', 
      header: 'Expected Amount', 
      render: (row: RemittanceRecord) => <span className="font-extrabold text-primary-950">{formatCurrency(row.expectedAmount)}</span> 
    },
    { 
      key: 'receivedAmount', 
      header: 'Received Amount', 
      render: (row: RemittanceRecord) => (
        <span className={cn(
          'font-extrabold',
          row.receivedAmount < row.expectedAmount ? 'text-rose-600' : 'text-emerald-600'
        )}>
          {formatCurrency(row.receivedAmount)}
        </span>
      )
    },
    { 
      key: 'status', 
      header: 'Status', 
      render: (row: RemittanceRecord) => (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="inline-block"
        >
          {getStatusBadge(row.status)}
        </motion.div>
      )
    },
    { 
      key: 'referenceNumber', 
      header: 'Reference/UTR', 
      render: (row: RemittanceRecord) => (
        <span className="font-mono text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md border border-gray-200/50">
          {row.referenceNumber}
        </span>
      )
    },
  ];

  // Inline expanded row shipment-level detail rendering
  const renderShipmentBreakdown = (remittance: RemittanceRecord) => {
    return (
      <div className="space-y-3">
        <div className="flex justify-between items-center pb-2 border-b border-gray-100">
          <h5 className="text-xs font-bold text-primary-950 uppercase tracking-wider">
            Shipment-level COD Breakdown — {remittance.id}
          </h5>
          {remittance.status === 'Partial' && (
            <div className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-1 flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Variance deficit of {formatCurrency(remittance.expectedAmount - remittance.receivedAmount)} detected</span>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-gray-400 uppercase font-bold tracking-wider border-b border-gray-100/50">
                <th className="py-2.5 pr-4">Shipment ID</th>
                <th className="py-2.5 pr-4">Order ID</th>
                <th className="py-2.5 pr-4">Customer</th>
                <th className="py-2.5 pr-4 text-right">Expected COD</th>
                <th className="py-2.5 pr-4 text-right">Collected COD</th>
                <th className="py-2.5 pr-4 text-right">Surcharge</th>
                <th className="py-2.5 pr-4 text-right">Net Payout</th>
                <th className="py-2.5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/30">
              {remittance.shipments.map((ship) => (
                <tr key={ship.shipmentId} className="hover:bg-gray-100/30">
                  <td className="py-3 font-bold text-primary-900">{ship.shipmentId}</td>
                  <td className="py-3 font-medium text-gray-500">{ship.orderId}</td>
                  <td className="py-3 font-semibold text-gray-700">{ship.customerName}</td>
                  <td className="py-3 text-right font-semibold text-gray-700">{formatCurrency(ship.expectedAmount)}</td>
                  <td className="py-3 text-right font-bold text-gray-700">
                    <span className={cn(ship.isDiscrepancy ? 'text-rose-600' : 'text-gray-700')}>
                      {formatCurrency(ship.collectedAmount)}
                    </span>
                  </td>
                  <td className="py-3 text-right text-rose-600 font-semibold">-{formatCurrency(ship.surcharge)}</td>
                  <td className="py-3 text-right font-extrabold text-primary-950">{formatCurrency(ship.netPayable)}</td>
                  <td className="py-3 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <Badge 
                        variant={ship.status === 'Reconciled' ? 'success' : ship.status === 'Discrepancy' ? 'error' : 'warning'} 
                        size="sm"
                        className="scale-95"
                      >
                        {ship.status}
                      </Badge>
                      {ship.isDiscrepancy && (
                        <span className="text-[9px] font-bold text-rose-600 bg-rose-50 px-1 py-0.5 rounded border border-rose-100 mt-0.5">
                          Mismatch: -{formatCurrency(ship.expectedAmount - ship.collectedAmount)}
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Filters & Actions row */}
      <div className="p-5 glass-panel border border-white/40 shadow-glass rounded-2xl flex flex-col gap-4">
        <div className="flex items-center gap-2 pb-3 border-b border-gray-100/80">
          <Filter className="h-4 w-4 text-primary-500" />
          <span className="font-heading font-extrabold text-sm text-primary-950">Filters & Payout Tools</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          {/* Courier Selector */}
          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Courier Agency</label>
            <select
              value={filters.courier}
              onChange={handleCourierChange}
              className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm focus:outline-hidden focus:ring-1 focus:ring-primary-500 focus:border-primary-500 transition-all cursor-pointer"
            >
              <option value="">All Couriers</option>
              {couriersList.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Date Picker Start */}
          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Start Date</label>
            <div className="relative">
              <Input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters(prev => ({ ...prev, startDate: e.target.value }))}
                className="w-full py-2"
              />
            </div>
          </div>

          {/* Date Picker End */}
          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">End Date</label>
            <div className="relative">
              <Input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters(prev => ({ ...prev, endDate: e.target.value }))}
                className="w-full py-2"
              />
            </div>
          </div>

          {/* Export Action Button */}
          <Button
            onClick={handleExportCSV}
            disabled={data.length === 0}
            variant="outline"
            className="w-full py-3 rounded-xl border border-gray-100 text-primary-950 font-bold bg-white hover:bg-gray-50 flex items-center justify-center gap-1.5 shadow-sm transition-all"
          >
            <Download className="h-4.5 w-4.5" /> Download Report
          </Button>
        </div>

        {/* Status Pills and Quick Reset */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mr-2">Status:</span>
            {['Paid', 'Pending', 'Partial', 'Delayed'].map((status) => {
              const active = filters.status === status;
              return (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-bold transition-all border cursor-pointer outline-hidden flex items-center gap-1',
                    active 
                      ? 'bg-primary-500 text-white border-primary-500 shadow-md shadow-primary-500/20' 
                      : 'bg-white hover:bg-gray-50 text-gray-600 border-gray-100 shadow-xs'
                  )}
                >
                  {status}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 self-start sm:self-center transition-colors cursor-pointer outline-hidden"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Loading & Main Table Layouts */}
      {isLoading ? (
        <div className="hidden md:block">
          <ExpandableTable
            columns={tableColumns}
            data={[]}
            rowKey={(r) => r.id}
            isLoading={true}
            renderExpandedRow={() => null}
          />
        </div>
      ) : data.length === 0 ? (
        <Card isHoverable={false} className="flex flex-col items-center justify-center py-16 text-center bg-white/70 border border-gray-100 shadow-glass">
          <div className="h-16 w-16 rounded-full bg-rose-50 flex items-center justify-center mb-4 text-rose-500 border border-rose-100">
            <XCircle className="h-8 w-8" />
          </div>
          {hasActiveFilters ? (
            <div className="space-y-4">
              <div>
                <h3 className="font-heading font-extrabold text-lg text-primary-950">No remittance logs match your filters</h3>
                <p className="text-sm text-gray-400 mt-1 max-w-sm">Try relaxing your courier parameters, status toggles, or date range selections.</p>
              </div>
              <Button onClick={onClearFilters} size="sm">
                Clear all filters
              </Button>
            </div>
          ) : (
            <div>
              <h3 className="font-heading font-extrabold text-lg text-primary-950">Cash-on-Delivery Ledger is Empty</h3>
              <p className="text-sm text-gray-400 mt-1 max-w-sm">COD remittance statements will display here automatically once shipments are delivered and cash collected.</p>
            </div>
          )}
        </Card>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block">
            <ExpandableTable
              columns={tableColumns}
              data={data}
              rowKey={(r) => r.id}
              renderExpandedRow={renderShipmentBreakdown}
            />
          </div>

          {/* Mobile Stacked Card View */}
          <div className="block md:hidden space-y-4">
            {data.map((rem) => {
              const isExpanded = !!mobileExpanded[rem.id];
              return (
                <div 
                  key={rem.id}
                  className={cn(
                    'bg-white border border-gray-100 rounded-2xl p-5 shadow-glass transition-all',
                    isExpanded ? 'ring-1 ring-primary-500/20 bg-primary-50/5' : ''
                  )}
                >
                  <div 
                    onClick={() => toggleMobileRow(rem.id)} 
                    className="flex justify-between items-start gap-2 cursor-pointer select-none"
                  >
                    <div className="text-left space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-400">{rem.date}</span>
                        {getStatusBadge(rem.status)}
                      </div>
                      <h4 className="font-heading font-extrabold text-base text-primary-950 flex items-center gap-1">
                        <Truck className="h-4 w-4 text-gray-400 shrink-0" />
                        {rem.courier}
                      </h4>
                      <div className="text-[11px] font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md border border-gray-200/50 inline-block font-mono">
                        {rem.referenceNumber}
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMobileRow(rem.id);
                      }}
                      className={cn(
                        'p-2 rounded-xl border border-gray-100 text-gray-400 hover:text-primary-600 transition-all flex items-center justify-center shrink-0',
                        isExpanded ? 'bg-primary-50 text-primary-600 border-primary-100' : ''
                      )}
                      aria-expanded={isExpanded}
                      aria-label={isExpanded ? 'Collapse card' : 'Expand card'}
                    >
                      <ChevronRight className={cn('h-5 w-5 transition-transform duration-200', isExpanded ? 'rotate-90' : '')} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100/60 text-left">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Expected COD</span>
                      <span className="font-extrabold text-primary-950 text-sm">{formatCurrency(rem.expectedAmount)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Received COD</span>
                      <span className={cn(
                        'font-extrabold text-sm',
                        rem.receivedAmount < rem.expectedAmount ? 'text-rose-600' : 'text-emerald-600'
                      )}>
                        {formatCurrency(rem.receivedAmount)}
                      </span>
                    </div>
                  </div>

                  {/* Accordion Shipment Details for Mobile */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ 
                          height: 'auto', 
                          opacity: 1,
                          transition: { height: { duration: 0.3 } }
                        }}
                        exit={{ 
                          height: 0, 
                          opacity: 0,
                          transition: { height: { duration: 0.25 } }
                        }}
                        className="overflow-hidden mt-4 pt-4 border-t border-dashed border-gray-200"
                      >
                        <div className="space-y-4">
                          <h5 className="text-[11px] font-bold text-primary-950 uppercase tracking-wider text-left">
                            Shipment Details ({rem.shipmentsCount})
                          </h5>
                          {rem.status === 'Partial' && (
                            <div className="text-left text-[11px] font-bold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg p-2.5 flex items-start gap-1.5 leading-relaxed">
                              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                              <span>Variance shortfall of {formatCurrency(rem.expectedAmount - rem.receivedAmount)} underpaid by courier.</span>
                            </div>
                          )}

                          <div className="space-y-3">
                            {rem.shipments.map(ship => (
                              <div key={ship.shipmentId} className="bg-gray-50 border border-gray-100/50 rounded-xl p-3 text-left space-y-2">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <div className="font-bold text-xs text-primary-950">{ship.shipmentId}</div>
                                    <div className="text-[10px] text-gray-400">Order: {ship.orderId}</div>
                                  </div>
                                  <Badge 
                                    variant={ship.status === 'Reconciled' ? 'success' : ship.status === 'Discrepancy' ? 'error' : 'warning'} 
                                    size="sm"
                                  >
                                    {ship.status}
                                  </Badge>
                                </div>

                                <div className="text-xs text-gray-600">
                                  Customer: <span className="font-semibold text-gray-800">{ship.customerName}</span>
                                </div>

                                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1.5 border-t border-gray-200/40">
                                  <div>
                                    <span className="text-gray-400 font-medium">Expected:</span>{' '}
                                    <span className="font-bold text-gray-700">{formatCurrency(ship.expectedAmount)}</span>
                                  </div>
                                  <div>
                                    <span className="text-gray-400 font-medium">Collected:</span>{' '}
                                    <span className={cn('font-bold', ship.isDiscrepancy ? 'text-rose-600' : 'text-gray-700')}>
                                      {formatCurrency(ship.collectedAmount)}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="text-gray-400 font-medium">COD Fee:</span>{' '}
                                    <span className="font-bold text-rose-600">-{formatCurrency(ship.surcharge)}</span>
                                  </div>
                                  <div>
                                    <span className="text-gray-400 font-medium">Net Payout:</span>{' '}
                                    <span className="font-extrabold text-primary-950">{formatCurrency(ship.netPayable)}</span>
                                  </div>
                                </div>

                                {ship.isDiscrepancy && (
                                  <div className="bg-rose-50/50 text-[10px] font-bold text-rose-600 p-1.5 rounded-lg border border-rose-100 flex items-center gap-1">
                                    <AlertTriangle className="h-3.5 w-3.5" />
                                    <span>Mismatch deficit: -{formatCurrency(ship.expectedAmount - ship.collectedAmount)}</span>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
