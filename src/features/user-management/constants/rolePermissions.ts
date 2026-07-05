import type { PermissionMatrixEntry } from '../types/userManagement.types';

export const rolePermissionsList: PermissionMatrixEntry[] = [
  {
    module: 'Shipments',
    admin: 'full',
    staff: 'full',
    finance: 'none',
    support: 'read'
  },
  {
    module: 'Rate Calculator',
    admin: 'full',
    staff: 'full',
    finance: 'full',
    support: 'full'
  },
  {
    module: 'Tracking Details',
    admin: 'full',
    staff: 'full',
    finance: 'full',
    support: 'full'
  },
  {
    module: 'Orders & Manifests',
    admin: 'full',
    staff: 'full',
    finance: 'none',
    support: 'read'
  },
  {
    module: 'Wallet Ledger',
    admin: 'full',
    staff: 'none',
    finance: 'full',
    support: 'none'
  },
  {
    module: 'Billing & Invoices',
    admin: 'full',
    staff: 'none',
    finance: 'full',
    support: 'none'
  },
  {
    module: 'Customs Documents',
    admin: 'full',
    staff: 'full',
    finance: 'full',
    support: 'read'
  },
  {
    module: 'Returns & NDR Desk',
    admin: 'full',
    staff: 'full',
    finance: 'none',
    support: 'full'
  },
  {
    module: 'Core System Settings',
    admin: 'full',
    staff: 'none',
    finance: 'none',
    support: 'none'
  },
  {
    module: 'User Role Control',
    admin: 'full',
    staff: 'none',
    finance: 'none',
    support: 'none'
  }
];
