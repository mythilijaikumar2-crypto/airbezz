import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { NDRRecord, NDROverviewStats, ContactLogEntry, NDRReason, NDRStatus } from '../types/ndr.types';

// In-memory mutable mock database for full interactive capabilities
let mockNDRsList: NDRRecord[] = [
  {
    id: 'ORD-98214',
    customerName: 'Vivaan Kapoor',
    customerPhone: '+91 98765 43210',
    pincode: '400001',
    courier: 'Delhivery',
    reason: 'Customer not available',
    attemptCount: 1,
    lastAttemptDate: '2026-07-01',
    createdDate: '2026-07-01', // 4 days ago relative to 2026-07-05 (Urgent flag)
    status: 'Action Required',
    contactLogs: [
      { id: '1', timestamp: '2026-07-02T10:30:00Z', channel: 'Call', outcome: 'Customer did not pick up call', loggedBy: 'System IVR' },
      { id: '2', timestamp: '2026-07-03T11:45:00Z', channel: 'WhatsApp', outcome: 'Delivered message to buyer', loggedBy: 'WhatsApp Agent' }
    ]
  },
  {
    id: 'ORD-12048',
    customerName: 'Rohan Mehta',
    customerPhone: '+91 91234 56789',
    pincode: '110001',
    courier: 'FedEx Global',
    reason: 'Address incorrect',
    attemptCount: 1,
    lastAttemptDate: '2026-07-03',
    createdDate: '2026-07-03', // 2 days ago (Not urgent)
    status: 'Action Required',
    contactLogs: [
      { id: '1', timestamp: '2026-07-03T14:20:00Z', channel: 'Call', outcome: 'Incorrect landmark, customer promised to update', loggedBy: 'Operator Ravi' }
    ]
  },
  {
    id: 'ORD-98124',
    customerName: 'Aarav Sharma',
    customerPhone: '+91 99887 76655',
    pincode: '560001',
    courier: 'DHL Express',
    reason: 'Refused to accept',
    attemptCount: 2,
    lastAttemptDate: '2026-07-04',
    createdDate: '2026-07-04', // 1 day ago
    status: 'Action Required',
    contactLogs: [
      { id: '1', timestamp: '2026-07-04T09:15:00Z', channel: 'Call', outcome: 'Refused saying price was higher than ordered', loggedBy: 'Courier Hub' }
    ]
  },
  {
    id: 'ORD-98125',
    customerName: 'Diya Patel',
    customerPhone: '+91 88776 65544',
    pincode: '600001',
    courier: 'Blue Dart',
    reason: 'Customer not available',
    attemptCount: 2,
    lastAttemptDate: '2026-06-30',
    createdDate: '2026-06-30', // 5 days ago (Urgent)
    status: 'Re-attempt Scheduled',
    contactLogs: [
      { id: '1', timestamp: '2026-07-01T12:00:00Z', channel: 'SMS', outcome: 'Sent SMS for delivery confirmation', loggedBy: 'System Auto' }
    ],
    preferredDate: '2026-07-06',
    courierNote: 'Please deliver after 4 PM'
  },
  {
    id: 'ORD-98216',
    customerName: 'Kabir Singh',
    customerPhone: '+91 77665 54433',
    pincode: '700001',
    courier: 'Delhivery',
    reason: 'Pincode unserviceable',
    attemptCount: 1,
    lastAttemptDate: '2026-06-29',
    createdDate: '2026-06-29', // 6 days ago (Urgent)
    status: 'RTO Initiated',
    contactLogs: []
  },
  {
    id: 'ORD-98217',
    customerName: 'Ira Joshi',
    customerPhone: '+91 66554 43322',
    pincode: '400002',
    courier: 'Delhivery',
    reason: 'Delivery delayed',
    attemptCount: 2,
    lastAttemptDate: '2026-07-04',
    createdDate: '2026-07-03',
    status: 'Resolved',
    contactLogs: [
      { id: '1', timestamp: '2026-07-04T16:00:00Z', channel: 'Call', outcome: 'Delivered successfully at reception', loggedBy: 'Courier Driver' }
    ]
  }
];

// Mock overall metrics
const getMockStats = (): NDROverviewStats => {
  const activeCount = mockNDRsList.filter(ndr => ndr.status === 'Action Required').length;
  const resolvedCount = mockNDRsList.filter(ndr => ndr.status === 'Resolved').length;

  return {
    activeNdrs: activeCount,
    resolvedThisWeek: resolvedCount + 12, // mock offset
    reattemptSuccessRate: 68,
    avgResolutionTime: '1.4 days'
  };
};

export const useGetNDRStats = () => {
  const queryClient = useQueryClient();
  return useQuery<NDROverviewStats>({
    queryKey: ['ndr-stats'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
      return getMockStats();
    }
  });
};

export const useGetNDRs = (filters: { courier?: string; status?: string; reason?: string } = {}) => {
  return useQuery<NDRRecord[]>({
    queryKey: ['ndrs', filters],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 400));
      let filtered = [...mockNDRsList];

      if (filters.courier) {
        filtered = filtered.filter(ndr => ndr.courier === filters.courier);
      }

      if (filters.status) {
        filtered = filtered.filter(ndr => ndr.status === filters.status);
      }

      if (filters.reason) {
        filtered = filtered.filter(ndr => ndr.reason === filters.reason);
      }

      return filtered;
    }
  });
};

// Mutation for Re-attempt
export const useReattemptNDRMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (variables: {
      orderId: string;
      preferredDate: string;
      updatedAddress?: string;
      courierNote?: string;
    }) => {
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate API delay
      
      const recordIndex = mockNDRsList.findIndex(ndr => ndr.id === variables.orderId);
      if (recordIndex !== -1) {
        const item = mockNDRsList[recordIndex];
        
        mockNDRsList[recordIndex] = {
          ...item,
          status: 'Re-attempt Scheduled',
          attemptCount: item.attemptCount + 1,
          preferredDate: variables.preferredDate,
          updatedAddress: variables.updatedAddress,
          courierNote: variables.courierNote,
          contactLogs: [
            ...item.contactLogs,
            {
              id: Math.random().toString(),
              timestamp: new Date().toISOString(),
              channel: 'Call',
              outcome: `Scheduled re-attempt on ${variables.preferredDate}. Note: ${variables.courierNote || 'None'}`,
              loggedBy: 'Merchant Dashboard'
            }
          ]
        };
      }
      return variables.orderId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ndrs'] });
      queryClient.invalidateQueries({ queryKey: ['ndr-stats'] });
    }
  });
};

// Mutation for RTO
export const useRTONDRMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (orderId: string) => {
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const recordIndex = mockNDRsList.findIndex(ndr => ndr.id === orderId);
      if (recordIndex !== -1) {
        const item = mockNDRsList[recordIndex];
        mockNDRsList[recordIndex] = {
          ...item,
          status: 'RTO Initiated',
          contactLogs: [
            ...item.contactLogs,
            {
              id: Math.random().toString(),
              timestamp: new Date().toISOString(),
              channel: 'SMS',
              outcome: 'Marked order as Return To Origin (RTO)',
              loggedBy: 'Merchant Dashboard'
            }
          ]
        };
      }
      return orderId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ndrs'] });
      queryClient.invalidateQueries({ queryKey: ['ndr-stats'] });
    }
  });
};

// Mutation for logging contact communication
export const useLogContactMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (variables: {
      orderId: string;
      channel: 'Call' | 'SMS' | 'WhatsApp';
      outcome: string;
    }) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const recordIndex = mockNDRsList.findIndex(ndr => ndr.id === variables.orderId);
      if (recordIndex !== -1) {
        const item = mockNDRsList[recordIndex];
        const newLog: ContactLogEntry = {
          id: Math.random().toString(),
          timestamp: new Date().toISOString(),
          channel: variables.channel,
          outcome: variables.outcome,
          loggedBy: 'Merchant User'
        };
        
        mockNDRsList[recordIndex] = {
          ...item,
          contactLogs: [...item.contactLogs, newLog]
        };
      }
      return variables.orderId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ndrs'] });
    }
  });
};

// Bulk mutations
export const useBulkReattemptMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (variables: {
      orderIds: string[];
      preferredDate: string;
      courierNote?: string;
    }) => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      variables.orderIds.forEach(id => {
        const idx = mockNDRsList.findIndex(ndr => ndr.id === id);
        if (idx !== -1) {
          const item = mockNDRsList[idx];
          mockNDRsList[idx] = {
            ...item,
            status: 'Re-attempt Scheduled',
            attemptCount: item.attemptCount + 1,
            preferredDate: variables.preferredDate,
            courierNote: variables.courierNote,
            contactLogs: [
              ...item.contactLogs,
              {
                id: Math.random().toString(),
                timestamp: new Date().toISOString(),
                channel: 'SMS',
                outcome: `Bulk scheduled re-attempt on ${variables.preferredDate}`,
                loggedBy: 'Merchant User (Bulk)'
              }
            ]
          };
        }
      });
      return variables.orderIds;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ndrs'] });
      queryClient.invalidateQueries({ queryKey: ['ndr-stats'] });
    }
  });
};

export const useBulkRTOMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (orderIds: string[]) => {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      orderIds.forEach(id => {
        const idx = mockNDRsList.findIndex(ndr => ndr.id === id);
        if (idx !== -1) {
          const item = mockNDRsList[idx];
          mockNDRsList[idx] = {
            ...item,
            status: 'RTO Initiated',
            contactLogs: [
              ...item.contactLogs,
              {
                id: Math.random().toString(),
                timestamp: new Date().toISOString(),
                channel: 'SMS',
                outcome: 'Bulk marked order as RTO',
                loggedBy: 'Merchant User (Bulk)'
              }
            ]
          };
        }
      });
      return orderIds;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ndrs'] });
      queryClient.invalidateQueries({ queryKey: ['ndr-stats'] });
    }
  });
};
