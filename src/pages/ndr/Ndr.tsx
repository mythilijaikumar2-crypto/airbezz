import React from 'react';
import { NDRDashboard } from '@/features/ndr-management/NDRDashboard';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * Sometimes a courier tries to deliver a package but can't — the customer 
 * wasn't home, the address was wrong, or they refused it. This module shows 
 * businesses every failed delivery in one place, lets them quickly schedule 
 * another attempt or send it back, and shows patterns over time — like if 
 * "customer not available" keeps happening in a certain area, so they can 
 * fix the root cause instead of losing sales.
 * ============================================================================
 */

export const Ndr: React.FC = () => {
  return <NDRDashboard />;
};
