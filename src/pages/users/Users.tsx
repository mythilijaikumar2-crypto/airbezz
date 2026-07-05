import React from 'react';
import { UserManagementDashboard } from '@/features/user-management/UserManagementDashboard';

/**
 * ============================================================================
 * CLIENT EXPLANATION
 * ============================================================================
 * As a business grows, one person can't manage everything alone. This module 
 * lets the business owner invite team members and give them specific access — 
 * for example, a finance person can see billing and payments but not create 
 * shipments, while a support person can handle customer issues but can't see 
 * financial data. This keeps sensitive information protected while still 
 * letting the team work efficiently together.
 * ============================================================================
 */

export const Users: React.FC = () => {
  return <UserManagementDashboard />;
};
