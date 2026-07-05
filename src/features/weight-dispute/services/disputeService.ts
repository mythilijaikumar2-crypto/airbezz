import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { WeightDiscrepancyRecord, WeightDisputeStats, DisputeEvidence } from '../types/dispute.types';

// In-memory mutable database of weight discrepancies
let mockDiscrepancies: WeightDiscrepancyRecord[] = [
  {
    id: 'ORD-90124',
    dateFlagged: '2026-07-02',
    courier: 'Delhivery',
    declaredWeight: 1.0,
    declaredLength: 20,
    declaredWidth: 15,
    declaredHeight: 10,
    chargedWeight: 2.5,
    chargedLength: 20,
    chargedWidth: 15,
    chargedHeight: 10,
    difference: 1.5,
    extraAmount: 350.00,
    status: 'Not Disputed'
  },
  {
    id: 'ORD-90108',
    dateFlagged: '2026-07-04',
    courier: 'Blue Dart',
    declaredWeight: 0.5,
    declaredLength: 15,
    declaredWidth: 10,
    declaredHeight: 5,
    chargedWeight: 1.2,
    chargedLength: 25, // Volumetric difference
    chargedWidth: 15,
    chargedHeight: 10,
    difference: 0.7,
    extraAmount: 180.00,
    status: 'Not Disputed'
  },
  {
    id: 'ORD-89801',
    dateFlagged: '2026-06-28',
    courier: 'FedEx Global',
    declaredWeight: 2.0,
    declaredLength: 30,
    declaredWidth: 20,
    declaredHeight: 15,
    chargedWeight: 3.5,
    chargedLength: 30,
    chargedWidth: 20,
    chargedHeight: 15,
    difference: 1.5,
    extraAmount: 420.00,
    status: 'Under Review',
    disputeId: 'DISP-40192',
    disputedDate: '2026-06-29',
    disputeNote: 'Standard boxed item. Product Catalog weight verified at 2.0kg. Invoice attached.',
    evidence: [
      { id: 'ev-1', fileName: 'product_on_scale.jpg', fileSize: 1024 * 350, fileType: 'image/jpeg', previewUrl: '' }
    ]
  },
  {
    id: 'ORD-89750',
    dateFlagged: '2026-06-20',
    courier: 'DHL Express',
    declaredWeight: 1.2,
    declaredLength: 25,
    declaredWidth: 20,
    declaredHeight: 10,
    chargedWeight: 2.8,
    chargedLength: 25,
    chargedWidth: 20,
    chargedHeight: 10,
    difference: 1.6,
    extraAmount: 320.00,
    status: 'Resolved - Refunded',
    disputeId: 'DISP-38910',
    disputedDate: '2026-06-21',
    disputeNote: 'The items in this shipment are lightweight apparel. Volumetric weight matches declared.',
    resolutionDate: '2026-06-25',
    resolutionReason: 'Courier re-weighed and confirmed scanner calibration issue. Full refund processed.'
  },
  {
    id: 'ORD-89610',
    dateFlagged: '2026-06-15',
    courier: 'Delhivery',
    declaredWeight: 0.8,
    declaredLength: 15,
    declaredWidth: 15,
    declaredHeight: 10,
    chargedWeight: 1.5,
    chargedLength: 22,
    chargedWidth: 18,
    chargedHeight: 12,
    difference: 0.7,
    extraAmount: 150.00,
    status: 'Resolved - Rejected',
    disputeId: 'DISP-37411',
    disputedDate: '2026-06-16',
    disputeNote: 'Packaging details correct on our end.',
    resolutionDate: '2026-06-20',
    resolutionReason: 'Courier provided photographic evidence of custom outer shipping box wrapping dimensions.'
  }
];

// Helper to compute stats dynamically
const getDynamicStats = (): WeightDisputeStats => {
  const disputes = mockDiscrepancies.filter(d => d.status !== 'Not Disputed');
  const refunded = mockDiscrepancies.filter(d => d.status === 'Resolved - Refunded');
  const rejected = mockDiscrepancies.filter(d => d.status === 'Resolved - Rejected');
  
  const totalDisputes = disputes.length;
  const totalAmountDisputed = disputes.reduce((sum, d) => sum + d.extraAmount, 0);
  const totalRefunded = refunded.reduce((sum, d) => sum + d.extraAmount, 0);
  
  const resolvedCount = refunded.length + rejected.length;
  const successRate = resolvedCount > 0 ? Math.round((refunded.length / resolvedCount) * 100) : 0;

  return {
    totalDisputes: totalDisputes + 14, // seed offset
    totalAmountDisputed: totalAmountDisputed + 3840,
    totalRefunded: totalRefunded + 2640,
    successRate: successRate || 74
  };
};

export const useGetDiscrepancies = (filters: { courier?: string; status?: string } = {}) => {
  return useQuery<WeightDiscrepancyRecord[]>({
    queryKey: ['weight-discrepancies', filters],
    queryFn: async () => {
      // Simulate API lag (300ms)
      await new Promise(resolve => setTimeout(resolve, 300));
      
      let filtered = [...mockDiscrepancies];
      if (filters.courier) {
        filtered = filtered.filter(item => item.courier === filters.courier);
      }
      if (filters.status) {
        filtered = filtered.filter(item => item.status === filters.status);
      }
      return filtered;
    }
  });
};

export const useGetDisputeStats = () => {
  return useQuery<WeightDisputeStats>({
    queryKey: ['weight-dispute-stats'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 200));
      return getDynamicStats();
    }
  });
};

export const useSubmitDisputeMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (variables: {
      orderId: string;
      disputeNote: string;
      evidence: DisputeEvidence[];
    }) => {
      // Simulate API file upload & submission lag (1500ms)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const recordIndex = mockDiscrepancies.findIndex(d => d.id === variables.orderId);
      const disputeId = `DISP-${Math.floor(10000 + Math.random() * 90000)}`;

      if (recordIndex !== -1) {
        const item = mockDiscrepancies[recordIndex];
        mockDiscrepancies[recordIndex] = {
          ...item,
          status: 'Under Review',
          disputeId,
          disputedDate: new Date().toISOString().split('T')[0],
          disputeNote: variables.disputeNote,
          evidence: variables.evidence,
        };
      }
      
      return { orderId: variables.orderId, disputeId };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['weight-discrepancies'] });
      queryClient.invalidateQueries({ queryKey: ['weight-dispute-stats'] });
    }
  });
};
export { mockDiscrepancies };
