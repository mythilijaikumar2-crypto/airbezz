import type { CountryRequirement } from '../types/customs.types';

export const countryRequirementsList: CountryRequirement[] = [
  {
    countryCode: 'US',
    countryName: 'United States',
    checklist: [
      { id: 'us-1', label: 'EIN / Tax ID of Importer', helperText: 'Required for commercial shipments valued over $2,500.', isRequired: true },
      { id: 'us-2', label: 'FDA Prior Notice', helperText: 'Mandatory if shipping food, cosmetics, drugs, or biological products.', isRequired: false },
      { id: 'us-3', label: 'TSCA Certification', helperText: 'Required for chemical substances, plastics, or water-based inks.', isRequired: false },
      { id: 'us-4', label: 'Commercial Invoice in English', helperText: 'Full line-item breakdowns with HS codes and country of origin details.', isRequired: true },
      { id: 'us-5', label: 'Lacey Act Declaration', helperText: 'Required for wood, paper, or plant-derived materials.', isRequired: false }
    ]
  },
  {
    countryCode: 'GB',
    countryName: 'United Kingdom',
    checklist: [
      { id: 'gb-1', label: 'EORI Number', helperText: 'Economic Operators Registration and Identification number is required for businesses importing to the UK.', isRequired: true },
      { id: 'gb-2', label: 'VAT Registration Number', helperText: 'Required for sales under £135 to calculate UK import VAT at checkout.', isRequired: true },
      { id: 'gb-3', label: 'Rules of Origin Certificate', helperText: 'Required to qualify for preferential duty rates under the UK-India trade agreement.', isRequired: false },
      { id: 'gb-4', label: 'Customs Declaration Service (CDS) entry', helperText: 'Must match courier routing documentation.', isRequired: true }
    ]
  },
  {
    countryCode: 'DE',
    countryName: 'Germany (EU)',
    checklist: [
      { id: 'de-1', label: 'EU EORI Number', helperText: 'Required for clearing customs in Germany and throughout the European Union.', isRequired: true },
      { id: 'de-2', label: 'IOSS (Import One-Stop Shop) ID', helperText: 'Used for B2C shipments valued under €150 to pre-pay EU VAT.', isRequired: false },
      { id: 'de-3', label: 'CE Mark Certificate', helperText: 'Mandatory for toys, electronics, medical gear, and safety products.', isRequired: false },
      { id: 'de-4', label: 'Dual-Language Commercial Invoice', helperText: 'Invoice must list values in EUR or USD with clear HS code declarations.', isRequired: true },
      { id: 'de-5', label: 'German Packaging Register (LUCID) ID', helperText: 'Required for B2C ecommerce packaging recycling compliance.', isRequired: true }
    ]
  },
  {
    countryCode: 'AU',
    countryName: 'Australia',
    checklist: [
      { id: 'au-1', label: 'Australian Business Number (ABN)', helperText: 'Required for business-to-business imports.', isRequired: false },
      { id: 'au-2', label: 'GST Import Registration ID', helperText: 'For merchants selling more than AUD 75,000 annually to Australian buyers.', isRequired: false },
      { id: 'au-3', label: 'Biosecurity Declaration', helperText: 'Australian Department of Agriculture requirement for wooden packaging, soil, or organic fibers.', isRequired: true },
      { id: 'au-4', label: 'Free Trade Agreement (AUSTINIA) Certificate', helperText: 'Required to qualify for duty-free access under Ind-Aus ECTA.', isRequired: false }
    ]
  },
  {
    countryCode: 'SG',
    countryName: 'Singapore',
    checklist: [
      { id: 'sg-1', label: 'Singapore Unique Entity Number (UEN)', helperText: 'Required for companies importing goods commercial-to-commercial.', isRequired: true },
      { id: 'sg-2', label: 'GST Registration Number', helperText: 'GST of 9% applies to all low-value imports under SGD 400.', isRequired: false },
      { id: 'sg-3', label: 'Customs Import Permit', helperText: 'Courier typically logs this. Merchant must provide complete invoice backing.', isRequired: true },
      { id: 'sg-4', label: 'Controlled Goods Permit', helperText: 'Needed for telecommunication devices, cosmetics, and food supplements.', isRequired: false }
    ]
  },
  {
    countryCode: 'AE',
    countryName: 'United Arab Emirates',
    checklist: [
      { id: 'ae-1', label: 'TRN (Tax Registration Number)', helperText: 'Required for UAE VAT compliance and clearing customs.', isRequired: false },
      { id: 'ae-2', label: 'Certificate of Origin (CoO)', helperText: 'Mandatory document attested by Chamber of Commerce for items valued over AED 10,000.', isRequired: true },
      { id: 'ae-3', label: 'Detailed Packing List', helperText: 'Weight, dimensions, box-marks, and product specs breakdown.', isRequired: true },
      { id: 'ae-4', label: 'ESMA / MoIAT Compliance Certificate', helperText: 'Required for specific electronics, cosmetics, and chemical goods.', isRequired: false }
    ]
  }
];
