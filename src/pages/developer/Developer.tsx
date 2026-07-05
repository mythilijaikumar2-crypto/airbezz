import React from 'react';
import { APIManagementDashboard } from '@/features/api-management/APIManagementDashboard';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * Larger businesses often want AIRBEEZ to talk directly to their own website 
 * or software instead of using the dashboard manually. This module gives 
 * them a secure API key to connect their systems, lets them set up automatic 
 * notifications (webhooks) when things happen — like when a shipment is 
 * delivered or a refund is processed — and shows them how much they're using 
 * the API so they can plan for growth. This turns AIRBEEZ from just a 
 * dashboard into a platform other systems can build on top of.
 * ============================================================================
 */

export const Developer: React.FC = () => {
  return <APIManagementDashboard />;
};
