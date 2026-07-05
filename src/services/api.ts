import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import type { Shipment, Quote, StoreOrder, Transaction, ComplianceDoc, SupportTicket } from '@/types';

// Mock base Axios client
const apiClient = axios.create({
  baseURL: '/api',
  timeout: 5000,
});

// Mock Shipments database
const mockShipmentsList: Shipment[] = [
  { id: 'SH-98124', date: '2026-07-04', origin: 'New York, US', dest: 'London, UK', carrier: 'DHL Express', mode: 'Air', cost: '$120.50', status: 'In Transit', variant: 'info' },
  { id: 'SH-98119', date: '2026-07-02', origin: 'Chicago, US', dest: 'Berlin, DE', carrier: 'FedEx Global', mode: 'Air', cost: '$189.00', status: 'Customs Hold', variant: 'warning' },
  { id: 'SH-98112', date: '2026-06-30', origin: 'Los Angeles, US', dest: 'Sydney, AU', carrier: 'UPS Trade', mode: 'Air', cost: '$340.20', status: 'Delivered', variant: 'success' },
  { id: 'SH-98108', date: '2026-06-28', origin: 'San Francisco, US', dest: 'Mumbai, IN', carrier: 'DHL Express', mode: 'Air', cost: '$95.00', status: 'Delivered', variant: 'success' },
  { id: 'SH-98101', date: '2026-06-25', origin: 'Seattle, US', dest: 'Rotterdam, NL', carrier: 'DP World', mode: 'Ocean', cost: '$1,120.00', status: 'Manifest Created', variant: 'default' },
];

export const useGetShipments = () => {
  return useQuery<Shipment[]>({
    queryKey: ['shipments'],
    queryFn: async () => {
      // Simulate API lag
      await new Promise((resolve) => setTimeout(resolve, 300));
      return mockShipmentsList;
    },
  });
};

export const useCreateShipment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newShipment: Omit<Shipment, 'id' | 'date' | 'cost' | 'status' | 'variant'>) => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const shipment: Shipment = {
        ...newShipment,
        id: `SH-${Math.floor(Math.random() * 90000) + 10000}`,
        date: new Date().toISOString().split('T')[0],
        cost: `$${(Math.random() * 200 + 50).toFixed(2)}`,
        status: 'Manifest Created',
        variant: 'default',
      };
      return shipment;
    },
    onSuccess: (newShipment) => {
      // Optimistic cache update
      queryClient.setQueryData<Shipment[]>(['shipments'], (old) => {
        return old ? [newShipment, ...old] : [newShipment];
      });
    },
  });
};
