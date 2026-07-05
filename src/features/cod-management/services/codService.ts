import { useQuery } from '@tanstack/react-query';
import type { RemittanceRecord, CODWalletOverview } from '../types/cod.types';

// Pre-seeded mock database demonstrating all states (Paid, Pending, Partial, Delayed)
const mockOverview: CODWalletOverview = {
  totalCollected: 184500, // ₹1,84,500 lifetime collected
  pendingRemittance: 32400, // ₹32,400 still owed by couriers
  lastRemittanceAmount: 24500, // ₹24,500
  lastRemittanceDate: '2026-07-03',
  nextExpectedRemittanceDate: '2026-07-06T23:59:59Z', // Tomorrow relative to 2026-07-05T13:56:05+05:30 (triggers scale pulse)
};

const mockRemittances: RemittanceRecord[] = [
  {
    id: 'REM-20491',
    date: '2026-07-03',
    courier: 'DHL Express',
    shipmentsCount: 3,
    expectedAmount: 12500,
    receivedAmount: 12500,
    status: 'Paid',
    referenceNumber: 'UTR892109482',
    shipments: [
      { shipmentId: 'SH-98124', orderId: 'SP-98214', customerName: 'Aarav Sharma', expectedAmount: 4500, collectedAmount: 4500, surcharge: 135, netPayable: 4365, isDiscrepancy: false, status: 'Reconciled' },
      { shipmentId: 'SH-98125', orderId: 'SP-98215', customerName: 'Diya Patel', expectedAmount: 5000, collectedAmount: 5000, surcharge: 150, netPayable: 4850, isDiscrepancy: false, status: 'Reconciled' },
      { shipmentId: 'SH-98126', orderId: 'SP-98216', customerName: 'Kabir Singh', expectedAmount: 3000, collectedAmount: 3000, surcharge: 90, netPayable: 2910, isDiscrepancy: false, status: 'Reconciled' },
    ]
  },
  {
    id: 'REM-20485',
    date: '2026-07-01',
    courier: 'FedEx Global',
    shipmentsCount: 2,
    expectedAmount: 8000,
    receivedAmount: 7200, // Discrepancy! Underpaid by ₹800
    status: 'Partial',
    referenceNumber: 'UTR892104711',
    shipments: [
      { shipmentId: 'SH-98119', orderId: 'AZ-12048', customerName: 'Rohan Mehta', expectedAmount: 5000, collectedAmount: 4200, surcharge: 150, netPayable: 4050, isDiscrepancy: true, status: 'Discrepancy' },
      { shipmentId: 'SH-98120', orderId: 'AZ-12049', customerName: 'Ananya Iyer', expectedAmount: 3000, collectedAmount: 3000, surcharge: 90, netPayable: 2910, isDiscrepancy: false, status: 'Reconciled' },
    ]
  },
  {
    id: 'REM-20472',
    date: '2026-06-25',
    courier: 'Delhivery',
    shipmentsCount: 4,
    expectedAmount: 15400,
    receivedAmount: 15400,
    status: 'Paid',
    referenceNumber: 'UTR892094812',
    shipments: [
      { shipmentId: 'SH-98101', orderId: 'SP-98201', customerName: 'Vivaan Kapoor', expectedAmount: 3400, collectedAmount: 3400, surcharge: 102, netPayable: 3298, isDiscrepancy: false, status: 'Reconciled' },
      { shipmentId: 'SH-98102', orderId: 'SP-98202', customerName: 'Ira Joshi', expectedAmount: 4000, collectedAmount: 4000, surcharge: 120, netPayable: 3880, isDiscrepancy: false, status: 'Reconciled' },
      { shipmentId: 'SH-98103', orderId: 'SP-98203', customerName: 'Sai Reddy', expectedAmount: 4500, collectedAmount: 4500, surcharge: 135, netPayable: 4365, isDiscrepancy: false, status: 'Reconciled' },
      { shipmentId: 'SH-98104', orderId: 'SP-98204', customerName: 'Pranav Nair', expectedAmount: 3500, collectedAmount: 3500, surcharge: 105, netPayable: 3395, isDiscrepancy: false, status: 'Reconciled' },
    ]
  },
  {
    id: 'REM-20460',
    date: '2026-06-20',
    courier: 'Blue Dart',
    shipmentsCount: 1,
    expectedAmount: 3500,
    receivedAmount: 0, // Delayed payment
    status: 'Delayed',
    referenceNumber: 'N/A',
    shipments: [
      { shipmentId: 'SH-98088', orderId: 'BD-30192', customerName: 'Meera Sen', expectedAmount: 3500, collectedAmount: 0, surcharge: 0, netPayable: 0, isDiscrepancy: true, status: 'Discrepancy' }
    ]
  },
  {
    id: 'REM-20455',
    date: '2026-07-05',
    courier: 'Delhivery',
    shipmentsCount: 2,
    expectedAmount: 6800,
    receivedAmount: 0,
    status: 'Pending',
    referenceNumber: 'N/A',
    shipments: [
      { shipmentId: 'SH-98150', orderId: 'SP-98250', customerName: 'Aditya Rao', expectedAmount: 3800, collectedAmount: 0, surcharge: 0, netPayable: 0, isDiscrepancy: false, status: 'Pending Collection' },
      { shipmentId: 'SH-98151', orderId: 'SP-98251', customerName: 'Kriti Verma', expectedAmount: 3000, collectedAmount: 0, surcharge: 0, netPayable: 0, isDiscrepancy: false, status: 'Pending Collection' },
    ]
  }
];

export const useGetCODOverview = () => {
  return useQuery<CODWalletOverview>({
    queryKey: ['cod-overview'],
    queryFn: async () => {
      // Simulate API loading lag (300ms)
      await new Promise((resolve) => setTimeout(resolve, 300));
      return mockOverview;
    },
  });
};

export interface RemittanceFilters {
  courier?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
}

export const useGetRemittances = (filters: RemittanceFilters = {}) => {
  return useQuery<RemittanceRecord[]>({
    queryKey: ['cod-remittances', filters],
    queryFn: async () => {
      // Simulate API loading lag (400ms)
      await new Promise((resolve) => setTimeout(resolve, 400));
      
      let filtered = [...mockRemittances];

      if (filters.courier) {
        const cLower = filters.courier.toLowerCase();
        filtered = filtered.filter(rem => rem.courier.toLowerCase().includes(cLower));
      }

      if (filters.status) {
        filtered = filtered.filter(rem => rem.status === filters.status);
      }

      if (filters.startDate) {
        filtered = filtered.filter(rem => rem.date >= (filters.startDate || ''));
      }

      if (filters.endDate) {
        filtered = filtered.filter(rem => rem.date <= (filters.endDate || ''));
      }

      return filtered;
    },
  });
};
