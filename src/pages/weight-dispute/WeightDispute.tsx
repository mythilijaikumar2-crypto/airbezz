import React from 'react';
import { WeightDisputeDashboard } from '@/features/weight-dispute/WeightDisputeDashboard';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * Courier companies sometimes charge extra by claiming a package weighs more 
 * than what the business declared when booking. This module automatically 
 * flags those mismatches, lets the business submit proof (photos, invoices) 
 * to dispute the extra charge, and tracks the dispute until it's resolved — 
 * helping recover money that was incorrectly charged.
 * ============================================================================
 */

export const WeightDispute: React.FC = () => {
  return <WeightDisputeDashboard />;
};
