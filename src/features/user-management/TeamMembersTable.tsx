import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Settings, 
  Trash2, 
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  ShieldAlert,
  Loader2,
  X,
  UserCheck,
  UserX
} from 'lucide-react';
import type { TeamMember, UserRole, MemberStatus } from './types/userManagement.types';
import { 
  useUpdateMemberRoleMutation, 
  useSuspendMemberMutation, 
  useRemoveMemberMutation 
} from './services/userManagementService';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

interface TeamMembersTableProps {
  data: TeamMember[];
  isLoading: boolean;
  onActionSuccess: (message: string) => void;
}

export const TeamMembersTable: React.FC<TeamMembersTableProps> = ({
  data,
  isLoading,
  onActionSuccess,
}) => {
  // Dialog selection states
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [suspendingMember, setSuspendingMember] = useState<TeamMember | null>(null);
  const [removingMember, setRemovingMember] = useState<TeamMember | null>(null);

  // Edit role states
  const [targetRole, setTargetRole] = useState<UserRole>('staff');
  const [shakeTrigger, setShakeTrigger] = useState(false);

  // Mutations
  const updateRoleMutation = useUpdateMemberRoleMutation();
  const suspendMutation = useSuspendMemberMutation();
  const removeMutation = useRemoveMemberMutation();

  // Admin count safeguard checks
  const activeAdminCount = data.filter(m => m.role === 'admin' && m.status === 'Active').length;

  const triggerShake = () => {
    setShakeTrigger(true);
    setTimeout(() => setShakeTrigger(false), 500);
  };

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return <Badge className="bg-purple-50 text-purple-700 border-purple-200/40">Admin</Badge>;
      case 'staff':
        return <Badge className="bg-blue-50 text-blue-700 border-blue-200/40">Staff</Badge>;
      case 'finance':
        return <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200/40">Finance</Badge>;
      case 'support':
        return <Badge className="bg-gray-100 text-gray-700 border-gray-250/20">Support</Badge>;
      default:
        return <Badge variant="default">{role}</Badge>;
    }
  };

  const getStatusBadge = (status: MemberStatus) => {
    return status === 'Active'
      ? <Badge variant="success">Active</Badge>
      : <Badge variant="error">Suspended</Badge>;
  };

  // Helper calculating gains/losses permission changes
  const getPermissionDelta = (oldRole: UserRole, newRole: UserRole) => {
    const deltas: Record<UserRole, Record<UserRole, { gains: string[]; losses: string[] }>> = {
      admin: {
        staff: { gains: [], losses: ['Wallet Ledger', 'Billing & Invoices', 'Settings', 'Role Controls'] },
        finance: { gains: [], losses: ['Shipments Dispatch', 'Orders & Manifests', 'Returns Desk', 'Settings', 'Role Controls'] },
        support: { gains: [], losses: ['Shipments Dispatch', 'Orders & Manifests', 'Wallet Ledger', 'Billing & Invoices', 'Settings', 'Role Controls'] },
        admin: { gains: [], losses: [] }
      },
      staff: {
        admin: { gains: ['Wallet Ledger', 'Billing & Invoices', 'Settings', 'Role Controls'], losses: [] },
        finance: { gains: ['Wallet Ledger', 'Billing & Invoices'], losses: ['Shipments Dispatch', 'Orders & Manifests', 'Returns Desk'] },
        support: { gains: [], losses: ['Shipments Dispatch', 'Orders & Manifests'] },
        staff: { gains: [], losses: [] }
      },
      finance: {
        admin: { gains: ['Shipments Dispatch', 'Orders & Manifests', 'Returns Desk', 'Settings', 'Role Controls'], losses: [] },
        staff: { gains: ['Shipments Dispatch', 'Orders & Manifests', 'Returns Desk'], losses: ['Wallet Ledger', 'Billing & Invoices'] },
        support: { gains: ['Returns Desk'], losses: ['Wallet Ledger', 'Billing & Invoices'] },
        finance: { gains: [], losses: [] }
      },
      support: {
        admin: { gains: ['Shipments Dispatch', 'Orders & Manifests', 'Wallet Ledger', 'Billing & Invoices', 'Settings', 'Role Controls'], losses: [] },
        staff: { gains: ['Shipments Dispatch', 'Orders & Manifests'], losses: [] },
        finance: { gains: ['Wallet Ledger', 'Billing & Invoices'], losses: ['Returns Desk'] },
        support: { gains: [], losses: [] }
      }
    };
    return deltas[oldRole]?.[newRole] || { gains: [], losses: [] };
  };

  // Handlers
  const handleEditRoleOpen = (member: TeamMember) => {
    setEditingMember(member);
    setTargetRole(member.role);
  };

  const handleEditRoleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;

    // Safeguard: Demoting the last remaining active Admin
    const isDemotingLastAdmin = editingMember.role === 'admin' && targetRole !== 'admin' && activeAdminCount === 1;
    if (isDemotingLastAdmin) {
      triggerShake();
      return;
    }

    updateRoleMutation.mutate(
      { memberId: editingMember.id, role: targetRole },
      {
        onSuccess: () => {
          onActionSuccess(`Updated role of ${editingMember.name} to ${targetRole.toUpperCase()}.`);
          setEditingMember(null);
        }
      }
    );
  };

  const handleSuspendSubmit = () => {
    if (!suspendingMember) return;

    // Safeguard: Suspending the last remaining active Admin
    const isSuspendingLastAdmin = suspendingMember.role === 'admin' && suspendingMember.status === 'Active' && activeAdminCount === 1;
    if (isSuspendingLastAdmin) {
      triggerShake();
      return;
    }

    suspendMutation.mutate(suspendingMember.id, {
      onSuccess: () => {
        const verb = suspendingMember.status === 'Active' ? 'suspended' : 'activated';
        onActionSuccess(`Successfully ${verb} ${suspendingMember.name}'s account.`);
        setSuspendingMember(null);
      }
    });
  };

  const handleRemoveSubmit = () => {
    if (!removingMember) return;

    // Safeguard: Removing the last remaining active Admin
    const isRemovingLastAdmin = removingMember.role === 'admin' && activeAdminCount === 1;
    if (isRemovingLastAdmin) {
      triggerShake();
      return;
    }

    removeMutation.mutate(removingMember.id, {
      onSuccess: () => {
        onActionSuccess(`Removed ${removingMember.name} from workspace.`);
        setRemovingMember(null);
      }
    });
  };

  return (
    <div className="w-full">
      {/* Desktop Table View */}
      <div className="hidden md:block w-full overflow-x-auto rounded-3xl border border-gray-100 shadow-glass bg-white/70 backdrop-blur-md">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Name</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Email Address</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Role Badge</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Account Status</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Last Active</th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100/50">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, rIdx) => (
                <tr key={rIdx} className="animate-pulse">
                  {Array.from({ length: 5 }).map((_, cIdx) => (
                    <td key={cIdx} className="px-6 py-4">
                      <div className="h-4 bg-gray-100 rounded w-3/4" />
                    </td>
                  ))}
                  <td className="px-6 py-4">
                    <div className="h-8 bg-gray-100 rounded-lg w-24 ml-auto" />
                  </td>
                </tr>
              ))
            ) : (
              data.map((row) => (
                <tr key={row.id} className="hover:bg-primary-50/5 transition-colors">
                  <td className="px-6 py-4 font-bold text-primary-950 flex items-center gap-2">
                    <div className="h-7 w-7 rounded-full bg-primary-50 border border-primary-100 flex items-center justify-center text-primary-500 text-xs shrink-0">
                      {row.name.charAt(0)}
                    </div>
                    <span>{row.name}</span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-500 font-mono">
                    {row.email}
                  </td>
                  <td className="px-6 py-4">
                    {getRoleBadge(row.role)}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(row.status)}
                  </td>
                  <td className="px-6 py-4 text-gray-400 font-semibold">
                    {row.lastActive}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEditRoleOpen(row)}
                      className="bg-white border-gray-150 hover:bg-gray-50 text-gray-700 font-bold py-1 px-2.5 inline-flex items-center gap-1"
                    >
                      <Settings className="h-3.5 w-3.5" /> Role
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSuspendingMember(row)}
                      className={cn(
                        'bg-white border-gray-150 hover:bg-gray-50 font-bold py-1 px-2.5 inline-flex items-center gap-1',
                        row.status === 'Active' ? 'text-amber-600 hover:text-amber-700' : 'text-emerald-600 hover:text-emerald-700'
                      )}
                    >
                      {row.status === 'Active' ? <UserX className="h-3.5 w-3.5" /> : <UserCheck className="h-3.5 w-3.5" />}
                      <span>{row.status === 'Active' ? 'Suspend' : 'Activate'}</span>
                    </Button>

                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setRemovingMember(row)}
                      className="hover:bg-rose-50 text-rose-600 font-bold py-1 px-2.5 inline-flex items-center gap-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Card View */}
      <div className="block md:hidden space-y-4">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, rIdx) => (
            <div key={rIdx} className="bg-white p-5 rounded-2xl border border-gray-100 animate-pulse space-y-3">
              <div className="flex justify-between">
                <div className="h-4 bg-gray-200 rounded w-1/3" />
                <div className="h-4 bg-gray-200 rounded w-1/4" />
              </div>
              <div className="h-3 bg-gray-200 rounded w-2/3" />
            </div>
          ))
        ) : (
          data.map((row) => (
            <div 
              key={row.id}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-glass text-left space-y-4"
            >
              {/* Header */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-primary-50 border border-primary-100 flex items-center justify-center text-primary-500 text-xs shrink-0 font-bold">
                    {row.name.charAt(0)}
                  </div>
                  <div>
                    <span className="font-bold text-primary-950 text-xs block leading-tight">{row.name}</span>
                    <span className="text-[10px] text-gray-400 font-semibold block mt-0.5">{row.email}</span>
                  </div>
                </div>
                {getStatusBadge(row.status)}
              </div>

              {/* Badges and action links */}
              <div className="flex justify-between items-center text-xs font-semibold border-t border-b border-gray-100/60 py-3">
                <div>
                  <span className="text-gray-400 font-bold uppercase tracking-wider block text-[9px] mb-0.5">Role</span>
                  {getRoleBadge(row.role)}
                </div>
                <div>
                  <span className="text-gray-400 font-bold uppercase tracking-wider block text-[9px] mb-0.5">Last Active</span>
                  <span className="text-gray-700">{row.lastActive}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2 pt-1 border-t border-gray-100/60">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleEditRoleOpen(row)}
                  className="flex-1 py-1.5 text-[11px] font-bold flex items-center justify-center gap-1"
                >
                  <Settings className="h-3.5 w-3.5" /> Role
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setSuspendingMember(row)}
                  className="flex-1 py-1.5 text-[11px] font-bold flex items-center justify-center gap-1"
                >
                  {row.status === 'Active' ? 'Suspend' : 'Activate'}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setRemovingMember(row)}
                  className="px-2.5 py-1.5 text-[11px] font-bold hover:bg-rose-50 text-rose-600 flex items-center justify-center gap-1"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* 1. EDIT ROLE DIALOG MODAL */}
      <AnimatePresence>
        {editingMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setEditingMember(null)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={shakeTrigger ? { x: [0, -10, 10, -10, 10, 0] } : { scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-gray-100 p-6 max-w-sm w-full z-10 space-y-4 shadow-2xl relative text-left"
            >
              <h5 className="font-heading font-extrabold text-sm text-primary-950 flex items-center gap-1.5 pb-2 border-b border-gray-100">
                <Settings className="h-4.5 w-4.5 text-primary-500" /> Alter Access Role
              </h5>

              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                Adjusting workspace authorization for <span className="text-primary-950 font-bold">{editingMember.name}</span> ({editingMember.email}).
              </p>

              {/* Selector */}
              <div className="flex flex-col gap-1 text-left">
                <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Access Role</label>
                <select
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value as UserRole)}
                  className="w-full bg-white border border-gray-150 rounded-2xl px-3 py-2.5 text-xs font-semibold text-gray-700 shadow-xs focus:ring-1 focus:ring-primary-500 focus:outline-hidden"
                >
                  <option value="admin">Administrator (Full Access)</option>
                  <option value="staff">Staff (Logistics & Shipments)</option>
                  <option value="finance">Finance (Wallet, Billing, Invoices)</option>
                  <option value="support">Support Desk (NDR & Returns, Read-Only)</option>
                </select>
              </div>

              {/* Permission change Deltas description */}
              {editingMember.role !== targetRole && (
                <div className="p-3 bg-gray-50 rounded-2xl border border-gray-150/40 text-[10px] space-y-2">
                  <span className="font-bold text-gray-400 block uppercase">Permissions delta:</span>
                  
                  {getPermissionDelta(editingMember.role, targetRole).gains.length > 0 && (
                    <div>
                      <span className="text-emerald-700 font-bold block">+ Gains:</span>
                      <ul className="list-disc list-inside text-gray-500 font-semibold pl-1.5 mt-0.5">
                        {getPermissionDelta(editingMember.role, targetRole).gains.map(g => (
                          <li key={g}>{g}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {getPermissionDelta(editingMember.role, targetRole).losses.length > 0 && (
                    <div>
                      <span className="text-rose-600 font-bold block">- Losses:</span>
                      <ul className="list-disc list-inside text-gray-500 font-semibold pl-1.5 mt-0.5">
                        {getPermissionDelta(editingMember.role, targetRole).losses.map(l => (
                          <li key={l}>{l}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Admin count warning check */}
              {editingMember.role === 'admin' && targetRole !== 'admin' && activeAdminCount === 1 && (
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-2xl text-[10px] text-rose-700 font-semibold flex gap-2">
                  <ShieldAlert className="h-4.5 w-4.5 text-rose-500 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Access demotion blocked. Arjun Mehta (you) or Sameer Sen must remain active Admin.
                  </p>
                </div>
              )}

              {/* Action buttons */}
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 text-xs" onClick={() => setEditingMember(null)} disabled={updateRoleMutation.isPending}>
                  Cancel
                </Button>
                <Button
                  onClick={handleEditRoleSubmit}
                  disabled={updateRoleMutation.isPending || (editingMember.role === 'admin' && targetRole !== 'admin' && activeAdminCount === 1)}
                  className="flex-1 text-xs bg-primary-600 hover:bg-primary-700"
                >
                  {updateRoleMutation.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Confirm Switch'}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. SUSPEND ACCOUNT DIALOG MODAL */}
      <AnimatePresence>
        {suspendingMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSuspendingMember(null)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={shakeTrigger ? { x: [0, -10, 10, -10, 10, 0] } : { scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-gray-100 p-6 max-w-sm w-full z-10 space-y-4 shadow-2xl relative text-left"
            >
              <h5 className="font-heading font-extrabold text-sm text-primary-950 flex items-center gap-1.5 pb-2 border-b border-gray-100">
                <AlertTriangle className="h-4.5 w-4.5 text-amber-500" /> Confirm Suspension Change
              </h5>

              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                Are you sure you want to {suspendingMember.status === 'Active' ? 'SUSPEND' : 'ACTIVATE'} the account of <span className="text-primary-950 font-bold">{suspendingMember.name}</span>?
                {suspendingMember.status === 'Active' && ' Suspended users are locked out of workspace operations immediately.'}
              </p>

              {/* Admin safeguard block */}
              {suspendingMember.role === 'admin' && suspendingMember.status === 'Active' && activeAdminCount === 1 && (
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-2xl text-[10px] text-rose-700 font-semibold flex gap-2">
                  <ShieldAlert className="h-4.5 w-4.5 text-rose-500 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Action Blocked: Arjun Mehta (you) or Sameer Sen must remain active Admin.
                  </p>
                </div>
              )}

              {/* Action buttons */}
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 text-xs" onClick={() => setSuspendingMember(null)} disabled={suspendMutation.isPending}>
                  Cancel
                </Button>
                <Button
                  onClick={handleSuspendSubmit}
                  disabled={suspendMutation.isPending || (suspendingMember.role === 'admin' && suspendingMember.status === 'Active' && activeAdminCount === 1)}
                  className={cn(
                    'flex-1 text-xs',
                    suspendingMember.status === 'Active' ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'
                  )}
                >
                  {suspendMutation.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Confirm'}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. REMOVE TEAM MEMBER DIALOG MODAL */}
      <AnimatePresence>
        {removingMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setRemovingMember(null)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={shakeTrigger ? { x: [0, -10, 10, -10, 10, 0] } : { scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-gray-100 p-6 max-w-sm w-full z-10 space-y-4 shadow-2xl relative text-left"
            >
              <h5 className="font-heading font-extrabold text-sm text-primary-950 flex items-center gap-1.5 pb-2 border-b border-gray-100">
                <Trash2 className="h-4.5 w-4.5 text-rose-500" /> Remove Team Member
              </h5>

              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                Are you sure you want to permanently remove <span className="text-primary-950 font-bold">{removingMember.name}</span> ({removingMember.email}) from this workspace? This action is destructive and cannot be undone.
              </p>

              {/* Admin safeguard block */}
              {removingMember.role === 'admin' && activeAdminCount === 1 && (
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-2xl text-[10px] text-rose-700 font-semibold flex gap-2">
                  <ShieldAlert className="h-4.5 w-4.5 text-rose-500 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Action Blocked: Arjun Mehta (you) or Sameer Sen must remain active Admin.
                  </p>
                </div>
              )}

              {/* Action buttons */}
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 text-xs" onClick={() => setRemovingMember(null)} disabled={removeMutation.isPending}>
                  Cancel
                </Button>
                <Button
                  onClick={handleRemoveSubmit}
                  disabled={removeMutation.isPending || (removingMember.role === 'admin' && activeAdminCount === 1)}
                  className="flex-1 text-xs bg-rose-600 hover:bg-rose-700"
                >
                  {removeMutation.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Permanently Remove'}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
