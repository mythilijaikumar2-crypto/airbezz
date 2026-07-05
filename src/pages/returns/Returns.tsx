import React from 'react';
import { ReturnsDashboard } from '@/features/returns-rto/ReturnsDashboard';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * Not every shipment goes smoothly — sometimes customers send products back, 
 * and sometimes couriers can't deliver and send the package back to the 
 * business. This module tracks both types of returns in one place, from the 
 * moment they're sent back until the business inspects the item and decides 
 * to refund the customer or put the product back in stock — plus it shows if 
 * RTOs are trending up, which can point to delivery or address problems worth 
 * fixing.
 * ============================================================================
 */

export const Returns: React.FC = () => {
  return <ReturnsDashboard />;
};
