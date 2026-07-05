export interface ProductLineItem {
  description: string;
  hsCode: string;
  quantity: number;
  unitValue: number;
  totalValue?: number;
  weight: number; // in kg
}

export interface CommercialInvoiceData {
  shipperName: string;
  shipperAddress: string;
  shipperCountry: string;
  shipperPhone: string;
  shipperIEC: string; // Import Export Code
  
  consigneeName: string;
  consigneeAddress: string;
  consigneeCountry: string;
  consigneePhone: string;
  consigneeEmail: string;
  
  currency: string;
  incoterms: 'FOB' | 'CIF' | 'DDP';
  reasonForExport: 'Sale' | 'Gift' | 'Sample' | 'Return';
  
  lineItems: ProductLineItem[];
  invoiceNumber: string;
  date: string;
}

export interface HSCodeEntry {
  code: string;
  description: string;
  category: string;
  dutyRate: number; // e.g. 8.5 for 8.5%
}

export interface CountryRequirementItem {
  id: string;
  label: string;
  helperText: string;
  isRequired: boolean;
}

export interface CountryRequirement {
  countryCode: string;
  countryName: string;
  checklist: CountryRequirementItem[];
}

export interface DutyEstimateResult {
  category: string;
  destinationCountry: string;
  declaredValue: number;
  dutyRate: number;
  dutyAmount: number;
  taxRate: number;
  taxAmount: number;
  totalCharges: number;
  currency: string;
  disclaimer: string;
}
