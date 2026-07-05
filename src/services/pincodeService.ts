import axios from 'axios';
import type { ServiceabilityResponse, NotificationRegistration } from '@/types/pincode';

// Simulated API client. Simply change base URL and configure headers later.
const apiClient = axios.create({
  baseURL: '/api/v1/logistics',
  timeout: 5000,
});

export const checkPincodeServiceability = async (pincode: string): Promise<ServiceabilityResponse> => {
  // Simulate network latency (800ms)
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Simulating an out of service code
  if (pincode === '999999' || pincode.startsWith('99')) {
    return {
      serviceable: false,
      couriers: [],
    };
  }

  // Standard mock results matching real courier partners
  return {
    serviceable: true,
    couriers: [
      {
        carrier: 'DHL Express (Premium)',
        logo: 'D',
        codSupported: false,
        estDays: '1-2 Days',
        prepaidCharge: 45.00,
        codCharge: 0.00,
      },
      {
        carrier: 'FedEx International Saver',
        logo: 'F',
        codSupported: true,
        estDays: '2-3 Days',
        prepaidCharge: 38.50,
        codCharge: 5.00,
      },
      {
        carrier: 'Delhivery Cross-Border',
        logo: 'DV',
        codSupported: true,
        estDays: '3-4 Days',
        prepaidCharge: 22.00,
        codCharge: 3.50,
      },
      {
        carrier: 'UPS Worldwide Express',
        logo: 'U',
        codSupported: false,
        estDays: '2 Days',
        prepaidCharge: 55.00,
        codCharge: 0.00,
      },
    ],
  };
};

export const registerPincodeNotification = async (registration: NotificationRegistration): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  console.log(`Notification registered for pincode ${registration.pincode} & email ${registration.email}`);
  return true;
};
