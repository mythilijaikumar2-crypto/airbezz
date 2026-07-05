import React from 'react';
import { CustomsDocsDashboard } from '@/features/customs-docs/CustomsDocsDashboard';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * Shipping internationally requires specific paperwork that domestic shipping 
 * doesn't — commercial invoices, HS codes for customs classification, and 
 * country-specific requirements. This module generates the correct documents 
 * automatically, helps businesses find the right classification codes for 
 * their products, and shows what's needed for each destination country — 
 * reducing the chance of shipments getting stuck or rejected at customs.
 * ============================================================================
 */

export const Customs: React.FC = () => {
  return <CustomsDocsDashboard />;
};
