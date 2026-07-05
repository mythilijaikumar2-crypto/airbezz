export type UserRole = 'admin' | 'staff' | 'finance' | 'support';

export type MemberStatus = 'Active' | 'Suspended';

export type InvitationStatus = 'Invited' | 'Expired';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: MemberStatus;
  lastActive: string; // YYYY-MM-DD HH:MM or relative description
}

export interface PendingInvite {
  id: string;
  email: string;
  role: UserRole;
  status: InvitationStatus;
  sentDate: string; // YYYY-MM-DD
}

export interface ActivityLogEntry {
  id: string;
  userName: string;
  userEmail: string;
  action: string;
  timestamp: string; // YYYY-MM-DD HH:MM
  module: string;
}

export type PermissionAccess = 'full' | 'read' | 'none';

export interface PermissionMatrixEntry {
  module: string;
  admin: PermissionAccess;
  staff: PermissionAccess;
  finance: PermissionAccess;
  support: PermissionAccess;
}
