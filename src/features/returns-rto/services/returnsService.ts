import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { ReturnRecord, ReturnsStats, RTOTrendPoint, InspectionResult, RefundMethod } from '../types/returns.types';

// In-memory mutable return records database
let mockReturns: ReturnRecord[] = [
  {
    id: 'RET-90124',
    originalOrderId: 'ORD-98214',
    type: 'customer_return',
    reason: 'Wrong item shipped / Size mismatch',
    customerName: 'Vivaan Kapoor',
    customerComments: 'Ordered a size L, but received size S. Colors do not match either. Requesting refund.',
    courier: 'Delhivery',
    status: 'Received', // Received at warehouse but not yet inspected (reminders state!)
    expectedReturnDate: '2026-07-04',
    trackingNumber: 'REV-DEL-90124',
    value: 1500,
    trackingTimeline: [
      { status: 'Return Request Approved', date: '2026-07-02 09:30', location: 'Merchant Dashboard', done: true },
      { status: 'Courier Assigned & Picked Up', date: '2026-07-03 14:15', location: 'Mumbai Hub', done: true },
      { status: 'In Transit Back', date: '2026-07-04 11:00', location: 'Central Sorting Facility', done: true },
      { status: 'Arrived at Warehouse', date: '2026-07-05 10:20', location: 'Primary Warehouse, Sector-10', done: true }
    ]
  },
  {
    id: 'RET-90108',
    originalOrderId: 'ORD-98215',
    type: 'rto',
    reason: 'Customer not available after 3 attempts',
    customerName: 'Rohan Mehta',
    courier: 'Blue Dart',
    status: 'In Transit Back',
    expectedReturnDate: '2026-07-07',
    trackingNumber: 'RTO-BD-90108',
    value: 1200,
    trackingTimeline: [
      { status: 'RTO Initiated (NDR Flagged)', date: '2026-07-03 18:30', location: 'Delhi Hub', done: true },
      { status: 'Shipment Route Reverted', date: '2026-07-04 09:00', location: 'Delhi Hub', done: true },
      { status: 'In Transit Back', date: '2026-07-05 13:45', location: 'Transit Center', done: true },
      { status: 'Arrived at Warehouse', date: 'N/A', location: 'Primary Warehouse, Sector-10', done: false }
    ]
  },
  {
    id: 'RET-89801',
    originalOrderId: 'ORD-98124',
    type: 'customer_return',
    reason: 'Product damaged upon arrival',
    customerName: 'Aarav Sharma',
    customerComments: 'The box seal was broken and the product body has visible scratches. Unacceptable packaging.',
    courier: 'FedEx Global',
    status: 'Initiated',
    expectedReturnDate: '2026-07-08',
    trackingNumber: 'REV-FED-89801',
    value: 2400,
    trackingTimeline: [
      { status: 'Return Request Approved', date: '2026-07-04 15:45', location: 'Merchant Dashboard', done: true },
      { status: 'Courier Assigned & Picked Up', date: 'N/A', location: 'Courier Depot', done: false },
      { status: 'In Transit Back', date: 'N/A', location: 'Depot Center', done: false },
      { status: 'Arrived at Warehouse', date: 'N/A', location: 'Primary Warehouse, Sector-10', done: false }
    ]
  },
  {
    id: 'RET-89750',
    originalOrderId: 'ORD-98125',
    type: 'rto',
    reason: 'Incorrect / Incomplete Delivery Address',
    customerName: 'Diya Patel',
    courier: 'DHL Express',
    status: 'Refunded',
    expectedReturnDate: '2026-06-25',
    trackingNumber: 'RTO-DHL-89750',
    value: 3500,
    trackingTimeline: [
      { status: 'RTO Initiated (NDR Flagged)', date: '2026-06-20 10:30', location: 'Bengaluru Hub', done: true },
      { status: 'Shipment Route Reverted', date: '2026-06-21 14:00', location: 'Bengaluru Hub', done: true },
      { status: 'In Transit Back', date: '2026-06-23 09:15', location: 'Sorting Depot', done: true },
      { status: 'Arrived at Warehouse', date: '2026-06-24 16:30', location: 'Primary Warehouse, Sector-10', done: true }
    ],
    inspection: {
      condition: 'Good',
      notes: 'Unopened original package box, perfect condition for restocking.',
      inspectedBy: 'Warehouse Inspector Raj',
      inspectedDate: '2026-06-25'
    },
    refundMethod: 'wallet_credit',
    refundStatus: 'Completed',
    refundAmount: 3500
  },
  {
    id: 'RET-89610',
    originalOrderId: 'ORD-98126',
    type: 'customer_return',
    reason: 'Changed mind / Quality not as expected',
    customerName: 'Kabir Singh',
    customerComments: 'The fabric feels too thin. I wanted a thick cotton fabric. Returning this item.',
    courier: 'Delhivery',
    status: 'Restocked',
    expectedReturnDate: '2026-06-20',
    trackingNumber: 'REV-DEL-89610',
    value: 800,
    trackingTimeline: [
      { status: 'Return Request Approved', date: '2026-06-15 11:30', location: 'Merchant Dashboard', done: true },
      { status: 'Courier Assigned & Picked Up', date: '2026-06-16 16:45', location: 'Kolkata Hub', done: true },
      { status: 'In Transit Back', date: '2026-06-18 10:15', location: 'Sorting Facility', done: true },
      { status: 'Arrived at Warehouse', date: '2026-06-19 14:20', location: 'Primary Warehouse, Sector-10', done: true }
    ],
    inspection: {
      condition: 'Good',
      notes: 'Item tags are intact, unworn shirt. Restocked to primary inventory.',
      inspectedBy: 'Warehouse Inspector Raj',
      inspectedDate: '2026-06-20'
    },
    restockedDate: '2026-06-20'
  }
];

// Seeded historical trend data over the last 6 months
const mockTrendData: RTOTrendPoint[] = [
  { month: 'Jan', rtoRate: 3.2 },
  { month: 'Feb', rtoRate: 3.5 },
  { month: 'Mar', rtoRate: 4.1 },
  { month: 'Apr', rtoRate: 4.8 },
  { month: 'May', rtoRate: 5.2 },
  { month: 'Jun', rtoRate: 5.8 } // showing RTO trending upwards
];

// Helper to compute stats dynamically
const getDynamicStats = (): ReturnsStats => {
  const returns = mockReturns;
  const refunded = returns.filter(r => r.status === 'Refunded');
  
  const totalReturnsCount = returns.length;
  const rtoCount = returns.filter(r => r.type === 'rto').length;
  const customerCount = returns.filter(r => r.type === 'customer_return').length;

  const rtoRate = totalReturnsCount > 0 ? Math.round((rtoCount / totalReturnsCount) * 100) : 0;
  const customerReturnRate = totalReturnsCount > 0 ? Math.round((customerCount / totalReturnsCount) * 100) : 0;
  const totalRefunded = refunded.reduce((sum, r) => sum + (r.refundAmount || 0), 0);

  return {
    totalReturnsThisMonth: totalReturnsCount + 32, // mock seed offset
    rtoRate: rtoRate || 5, // mock 5% RTO
    customerReturnRate: customerReturnRate || 8, // mock 8% Customer returns
    totalRefunded: totalRefunded + 18450
  };
};

export const useGetReturns = (filters: { type?: string; status?: string } = {}) => {
  return useQuery<ReturnRecord[]>({
    queryKey: ['returns-list', filters],
    queryFn: async () => {
      // Simulate API loading lag (300ms)
      await new Promise(resolve => setTimeout(resolve, 300));
      
      let filtered = [...mockReturns];

      if (filters.type) {
        filtered = filtered.filter(item => item.type === filters.type);
      }

      if (filters.status) {
        filtered = filtered.filter(item => item.status === filters.status);
      }

      return filtered;
    }
  });
};

export const useGetReturnStats = () => {
  return useQuery<ReturnsStats>({
    queryKey: ['returns-stats'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 200));
      return getDynamicStats();
    }
  });
};

export const useGetRTOTrendData = () => {
  return useQuery<RTOTrendPoint[]>({
    queryKey: ['rto-trend'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 200));
      return mockTrendData;
    }
  });
};

// Mutation: Mark Inspected
export const useInspectReturnMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (variables: {
      returnId: string;
      condition: 'Good' | 'Damaged' | 'Missing Parts' | 'Unopened';
      notes: string;
      photoName?: string;
      photoUrl?: string;
    }) => {
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate inspection save

      const idx = mockReturns.findIndex(r => r.id === variables.returnId);
      if (idx !== -1) {
        const item = mockReturns[idx];
        const inspection: InspectionResult = {
          condition: variables.condition,
          notes: variables.notes,
          photoName: variables.photoName,
          photoUrl: variables.photoUrl,
          inspectedBy: 'Warehouse Manager Raj',
          inspectedDate: new Date().toISOString().split('T')[0]
        };

        mockReturns[idx] = {
          ...item,
          status: 'Inspected',
          inspection
        };
      }
      return variables.returnId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['returns-list'] });
    }
  });
};

// Mutation: Approve Refund
export const useApproveRefundMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (variables: {
      returnId: string;
      refundMethod: RefundMethod;
      refundAmount: number;
    }) => {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate payment cycle

      const idx = mockReturns.findIndex(r => r.id === variables.returnId);
      if (idx !== -1) {
        const item = mockReturns[idx];
        mockReturns[idx] = {
          ...item,
          status: 'Refunded',
          refundMethod: variables.refundMethod,
          refundStatus: 'Completed',
          refundAmount: variables.refundAmount,
        };
      }
      return variables.returnId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['returns-list'] });
      queryClient.invalidateQueries({ queryKey: ['returns-stats'] });
    }
  });
};

// Mutation: Restock Item
export const useRestockItemMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (returnId: string) => {
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate inventory restocking

      const idx = mockReturns.findIndex(r => r.id === returnId);
      if (idx !== -1) {
        const item = mockReturns[idx];
        mockReturns[idx] = {
          ...item,
          status: 'Restocked',
          restockedDate: new Date().toISOString().split('T')[0]
        };
      }
      return returnId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['returns-list'] });
    }
  });
};

// Mutation: Reject Return
export const useRejectReturnMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (variables: {
      returnId: string;
      rejectionReason: string;
    }) => {
      await new Promise(resolve => setTimeout(resolve, 800)); // Save audit log

      const idx = mockReturns.findIndex(r => r.id === variables.returnId);
      if (idx !== -1) {
        const item = mockReturns[idx];
        mockReturns[idx] = {
          ...item,
          status: 'Rejected',
          rejectionReason: variables.rejectionReason,
        };
      }
      return variables.returnId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['returns-list'] });
    }
  });
};
