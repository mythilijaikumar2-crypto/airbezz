import React from 'react';
import { CODDashboard } from '@/features/cod-management/CODDashboard';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * When customers pay cash on delivery, the courier company collects that cash 
 * and is supposed to pay it back to the business on a regular schedule. 
 * This module lets businesses track exactly how much cash they're owed, 
 * see when they'll receive it, and immediately spot if a courier has paid 
 * less than expected — so nothing gets lost in the process.
 * ============================================================================
 */

export const Cod: React.FC = () => {
  return <CODDashboard />;
};
