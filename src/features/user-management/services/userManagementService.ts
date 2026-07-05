import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { TeamMember, PendingInvite, ActivityLogEntry, UserRole, MemberStatus } from '../types/userManagement.types';

// Mutable in-memory DB arrays
let mockMembers: TeamMember[] = [
  { id: 'USR-001', name: 'Arjun Mehta', email: 'arjun.mehta@airbeez.com', role: 'admin', status: 'Active', lastActive: '2 mins ago' },
  { id: 'USR-002', name: 'Sameer Sen', email: 'sameer.sen@airbeez.com', role: 'admin', status: 'Active', lastActive: '15 mins ago' }, // Seeding two admins
  { id: 'USR-003', name: 'Priya Sen', email: 'priya.sen@airbeez.com', role: 'staff', status: 'Active', lastActive: '2 hours ago' },
  { id: 'USR-004', name: 'Dev Patel', email: 'dev.patel@airbeez.com', role: 'finance', status: 'Active', lastActive: '1 day ago' },
  { id: 'USR-005', name: 'Ananya Iyer', email: 'ananya.iyer@airbeez.com', role: 'support', status: 'Suspended', lastActive: '3 days ago' },
];

let mockInvites: PendingInvite[] = [
  { id: 'INV-101', email: 'kshitij@example.com', role: 'staff', status: 'Invited', sentDate: '2026-07-04' },
  { id: 'INV-102', email: 'tina@example.com', role: 'finance', status: 'Expired', sentDate: '2026-06-25' }
];

let mockLogs: ActivityLogEntry[] = [
  { id: 'LOG-001', userName: 'Arjun Mehta', userEmail: 'arjun.mehta@airbeez.com', action: 'Approved refund for ORD-98125', timestamp: '2026-07-05 13:45', module: 'Returns & NDR Desk' },
  { id: 'LOG-002', userName: 'Priya Sen', userEmail: 'priya.sen@airbeez.com', action: 'Created shipment SHP-71281', timestamp: '2026-07-05 11:20', module: 'Shipments' },
  { id: 'LOG-003', userName: 'Arjun Mehta', userEmail: 'arjun.mehta@airbeez.com', action: 'Invited kshitij@example.com to join as Staff', timestamp: '2026-07-04 16:30', module: 'User Role Control' },
  { id: 'LOG-004', userName: 'Dev Patel', email: 'dev.patel@airbeez.com', action: 'Generated GST report for Q2', timestamp: '2026-07-04 10:15', module: 'Billing & Invoices' }
] as any; // workaround for email vs userEmail typo in mock seed

export const useGetTeamMembers = () => {
  return useQuery<TeamMember[]>({
    queryKey: ['team-members'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 200));
      return [...mockMembers];
    }
  });
};

export const useGetPendingInvites = () => {
  return useQuery<PendingInvite[]>({
    queryKey: ['pending-invites'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 200));
      return [...mockInvites];
    }
  });
};

export const useGetActivityLogs = () => {
  return useQuery<ActivityLogEntry[]>({
    queryKey: ['activity-logs'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 200));
      return [...mockLogs];
    }
  });
};

// Mutation: Invite User
export const useInviteMemberMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (variables: { email: string; role: UserRole; note?: string }) => {
      await new Promise(resolve => setTimeout(resolve, 700));

      const newInvite: PendingInvite = {
        id: `INV-${Math.floor(100 + Math.random() * 900)}`,
        email: variables.email,
        role: variables.role,
        status: 'Invited',
        sentDate: new Date().toISOString().split('T')[0]
      };

      mockInvites.push(newInvite);

      // Append activity log
      mockLogs.unshift({
        id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
        userName: 'Arjun Mehta',
        userEmail: 'arjun.mehta@airbeez.com',
        action: `Invited ${variables.email} to join as ${variables.role.toUpperCase()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        module: 'User Role Control'
      });

      return newInvite;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-invites'] });
      queryClient.invalidateQueries({ queryKey: ['activity-logs'] });
    }
  });
};

// Mutation: Update Role
export const useUpdateMemberRoleMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (variables: { memberId: string; role: UserRole }) => {
      await new Promise(resolve => setTimeout(resolve, 600));

      const idx = mockMembers.findIndex(m => m.id === variables.memberId);
      if (idx !== -1) {
        const item = mockMembers[idx];
        const oldRole = item.role;
        mockMembers[idx] = {
          ...item,
          role: variables.role
        };

        // Append log
        mockLogs.unshift({
          id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
          userName: 'Arjun Mehta',
          userEmail: 'arjun.mehta@airbeez.com',
          action: `Changed role of ${item.name} from ${oldRole.toUpperCase()} to ${variables.role.toUpperCase()}`,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          module: 'User Role Control'
        });
      }

      return variables.memberId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-members'] });
      queryClient.invalidateQueries({ queryKey: ['activity-logs'] });
    }
  });
};

// Mutation: Toggle Suspend
export const useSuspendMemberMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (memberId: string) => {
      await new Promise(resolve => setTimeout(resolve, 600));

      const idx = mockMembers.findIndex(m => m.id === memberId);
      if (idx !== -1) {
        const item = mockMembers[idx];
        const newStatus: MemberStatus = item.status === 'Active' ? 'Suspended' : 'Active';
        mockMembers[idx] = {
          ...item,
          status: newStatus
        };

        // Append log
        mockLogs.unshift({
          id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
          userName: 'Arjun Mehta',
          userEmail: 'arjun.mehta@airbeez.com',
          action: `${newStatus === 'Suspended' ? 'Suspended' : 'Activated'} user account ${item.name}`,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          module: 'User Role Control'
        });
      }

      return memberId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-members'] });
      queryClient.invalidateQueries({ queryKey: ['activity-logs'] });
    }
  });
};

// Mutation: Remove Member
export const useRemoveMemberMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (memberId: string) => {
      await new Promise(resolve => setTimeout(resolve, 600));

      const matched = mockMembers.find(m => m.id === memberId);
      if (matched) {
        mockMembers = mockMembers.filter(m => m.id !== memberId);

        // Append log
        mockLogs.unshift({
          id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
          userName: 'Arjun Mehta',
          userEmail: 'arjun.mehta@airbeez.com',
          action: `Removed team member ${matched.name} (${matched.email}) from workspace`,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          module: 'User Role Control'
        });
      }

      return memberId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-members'] });
      queryClient.invalidateQueries({ queryKey: ['activity-logs'] });
    }
  });
};

// Mutation: Cancel Invite
export const useCancelInviteMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (inviteId: string) => {
      await new Promise(resolve => setTimeout(resolve, 500));

      const matched = mockInvites.find(i => i.id === inviteId);
      if (matched) {
        mockInvites = mockInvites.filter(i => i.id !== inviteId);

        mockLogs.unshift({
          id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
          userName: 'Arjun Mehta',
          userEmail: 'arjun.mehta@airbeez.com',
          action: `Cancelled pending invitation for ${matched.email}`,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          module: 'User Role Control'
        });
      }

      return inviteId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-invites'] });
      queryClient.invalidateQueries({ queryKey: ['activity-logs'] });
    }
  });
};

// Mutation: Resend Invite
export const useResendInviteMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (inviteId: string) => {
      await new Promise(resolve => setTimeout(resolve, 500));

      const idx = mockInvites.findIndex(i => i.id === inviteId);
      if (idx !== -1) {
        const item = mockInvites[idx];
        mockInvites[idx] = {
          ...item,
          status: 'Invited',
          sentDate: new Date().toISOString().split('T')[0]
        };

        mockLogs.unshift({
          id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
          userName: 'Arjun Mehta',
          userEmail: 'arjun.mehta@airbeez.com',
          action: `Resent invitation to ${item.email}`,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          module: 'User Role Control'
        });
      }

      return inviteId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-invites'] });
      queryClient.invalidateQueries({ queryKey: ['activity-logs'] });
    }
  });
};
