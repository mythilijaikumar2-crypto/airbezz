import { useQuery, useMutation } from '@tanstack/react-query';
import type { HSCodeEntry, DutyEstimateResult } from '../types/customs.types';

// Seeded dataset of common HS Codes
export const mockHSCodes: HSCodeEntry[] = [
  // Electronics
  { code: '8517.13.00', description: 'Smartphones and other cellular network handsets', category: 'Electronics', dutyRate: 2.5 },
  { code: '8471.30.10', description: 'Laptops, tablets, and portable computers under 10kg', category: 'Electronics', dutyRate: 0.0 },
  { code: '8504.40.90', description: 'USB wall chargers, power adapters, and static converters', category: 'Electronics', dutyRate: 1.5 },
  { code: '8517.62.00', description: 'Smartwatches, Bluetooth headsets, and wireless transceivers', category: 'Electronics', dutyRate: 3.0 },
  
  // Apparel & Textile
  { code: '6109.10.00', description: 'Cotton T-shirts, singlets, and tank tops (knitted or crocheted)', category: 'Apparel', dutyRate: 12.0 },
  { code: '6203.42.00', description: 'Men\'s cotton trousers, breeches, and denim jeans', category: 'Apparel', dutyRate: 10.2 },
  { code: '6104.62.00', description: 'Women\'s cotton trousers, leggings, and shorts', category: 'Apparel', dutyRate: 11.5 },
  { code: '6201.40.00', description: 'Windbreakers, overcoats, and outdoor jackets (synthetic fibers)', category: 'Apparel', dutyRate: 8.0 },

  // Cosmetics & Beauty
  { code: '3304.99.90', description: 'Lipsticks, lip balms, and lip glosses', category: 'Cosmetics', dutyRate: 4.5 },
  { code: '3304.99.30', description: 'Moisturizers, anti-aging face creams, and skin lotions', category: 'Cosmetics', dutyRate: 5.5 },
  { code: '3303.00.10', description: 'Perfumes, colognes, and toilet waters', category: 'Cosmetics', dutyRate: 6.0 },
  { code: '3305.10.00', description: 'Hair shampoos, conditioners, and hair sprays', category: 'Cosmetics', dutyRate: 2.0 },

  // Sports & Equipment
  { code: '9506.91.00', description: 'Yoga mats, resistance bands, and general exercise equipment', category: 'Sports', dutyRate: 4.0 },
  { code: '9506.51.00', description: 'Tennis rackets, squash rackets, and parts', category: 'Sports', dutyRate: 3.5 },
  { code: '9506.62.00', description: 'Inflatable sports balls (soccer, basketball, volleyball)', category: 'Sports', dutyRate: 2.2 },
  
  // Kitchen & Household
  { code: '6911.10.00', description: 'Porcelain or china tableware, plates, and kitchen mugs', category: 'Household', dutyRate: 6.5 },
  { code: '7323.93.00', description: 'Stainless steel cooking pans, pots, and kitchen utensils', category: 'Household', dutyRate: 3.2 }
];

// Query hook for HS Code search
export const useHSLookupQuery = (query: string) => {
  return useQuery<HSCodeEntry[]>({
    queryKey: ['hs-lookup', query],
    queryFn: async () => {
      // Simulate API search latency (200ms)
      await new Promise(resolve => setTimeout(resolve, 200));
      
      const trimmed = query.trim().toLowerCase();
      if (!trimmed) return mockHSCodes.slice(0, 5); // Return top 5 default

      return mockHSCodes.filter(
        item => 
          item.code.includes(trimmed) || 
          item.description.toLowerCase().includes(trimmed) || 
          item.category.toLowerCase().includes(trimmed)
      );
    }
  });
};

// Duty Estimator mutation
export const useEstimateDutyMutation = () => {
  return useMutation({
    mutationFn: async (variables: {
      category: string;
      destinationCountry: string;
      declaredValue: number;
    }) => {
      // Simulate calculation lag (700ms)
      await new Promise(resolve => setTimeout(resolve, 700));

      const { category, destinationCountry, declaredValue } = variables;
      
      // Determine duty rate based on category and destination
      let dutyRate = 4.0; // default
      const matchedHSEntries = mockHSCodes.filter(h => h.category === category);
      if (matchedHSEntries.length > 0) {
        dutyRate = matchedHSEntries[0].dutyRate;
      }

      // Add a slight multiplier based on destination country
      if (destinationCountry === 'GB') dutyRate += 1.5;
      else if (destinationCountry === 'DE') dutyRate += 2.0;
      else if (destinationCountry === 'US') dutyRate = Math.max(0.5, dutyRate - 1.0);

      // Determine tax (VAT/GST/Sales tax) based on destination country
      let taxRate = 0.0;
      switch (destinationCountry) {
        case 'GB':
          taxRate = 20.0; // 20% UK VAT
          break;
        case 'DE':
          taxRate = 19.0; // 19% German VAT
          break;
        case 'AU':
          taxRate = 10.0; // 10% Australian GST
          break;
        case 'SG':
          taxRate = 9.0; // 9% Singapore GST
          break;
        case 'AE':
          taxRate = 5.0; // 5% UAE VAT
          break;
        case 'US':
          taxRate = 0.0; // Import sales tax collected locally by states, 0 at border
          break;
        default:
          taxRate = 10.0;
      }

      const dutyAmount = parseFloat(((declaredValue * dutyRate) / 100).toFixed(2));
      const taxableValue = declaredValue + dutyAmount;
      const taxAmount = parseFloat(((taxableValue * taxRate) / 100).toFixed(2));
      const totalCharges = parseFloat((dutyAmount + taxAmount).toFixed(2));

      const result: DutyEstimateResult = {
        category,
        destinationCountry,
        declaredValue,
        dutyRate,
        dutyAmount,
        taxRate,
        taxAmount,
        totalCharges,
        currency: 'USD',
        disclaimer: 'DISCLAIMER: The calculations shown are mock estimates for logistical planning only. Actual duty and tax rates are determined at the port of entry by local customs officials.'
      };

      return result;
    }
  });
};
