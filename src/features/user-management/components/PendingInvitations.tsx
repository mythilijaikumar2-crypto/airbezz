import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Clock, RefreshCw, XCircle, Trash2, ArrowRight } from 'lucide-react';
import { useGetPendingInvites, useCancelInviteMutation, useResendInviteMutation } from '../services/userManagementService';
import type { PendingInvite, UserRole } from '../types/userManagement.types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

interface PendingInvitationsProps {
  onActionSuccess: (message: string) => void;
}

export const PendingInvitations: React.FC<PendingInvitationsProps> = ({
  onActionSuccess,
}) => {
  const { data: invites, isLoading } = useGetPendingInvites();
  const cancelMutation = useCancelInviteMutation();
  const resendMutation = useResendInviteMutation();

  const handleCancel = (id: string, email: string) => {
    if (confirm(`Are you sure you want to cancel the invitation sent to ${email}?`)) {
      cancelMutation.mutate(id, {
        onSuccess: () => {
          onActionSuccess(`Cancelled invitation for ${email}.`);
        }
      });
    }
  };

  const handleResend = (id: string, email: string) => {
    resendMutation.mutate(id, {
      onSuccess: () => {
        onActionSuccess(`Resent workspace invitation link to ${email}.`);
      }
    });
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

  const getStatusBadge = (status: string) => {
    if (status === 'Expired') {
      return (
        <Badge variant="error" className="flex items-center gap-1">
          <XCircle className="h-3 w-3 shrink-0" />
          <span>Expired</span>
        </Badge>
      );
    }
    return (
      <Badge variant="info" className="flex items-center gap-1">
        <Clock className="h-3 w-3 shrink-0 animate-pulse" />
        <span>Invited</span>
      </Badge>
    );
  };

  // Stagger entry configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 }
  };

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse text-left max-w-4xl mx-auto">
        <div className="h-4 bg-gray-200 rounded w-1/4" />
        <div className="h-28 bg-gray-100 rounded-2xl w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6 text-left max-w-4xl mx-auto">
      <div>
        <h4 className="font-heading font-extrabold text-sm text-primary-950">
          Pending Workspace Invites
        </h4>
        <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
          Sent links awaiting registration checks. Expired invitations can be resent to reset their validity counters.
        </p>
      </div>

      {invites?.length === 0 ? (
        <div className="py-12 border border-gray-100 rounded-3xl bg-white/50 text-center flex flex-col items-center justify-center">
          <Mail className="h-10 w-10 text-gray-300 mb-2 stroke-[1.5]" />
          <h4 className="font-heading font-extrabold text-sm text-primary-950">No Pending Invites</h4>
          <p className="text-xs text-gray-400 font-semibold mt-1">
            All team invitations have either been accepted or cancelled.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block w-full overflow-x-auto rounded-2xl border border-gray-100 shadow-glass bg-white/70 backdrop-blur-md">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Email Address</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Target Role</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Status</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase">Sent Date</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase text-right">Actions</th>
                </tr>
              </thead>
              
              <motion.tbody 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="divide-y divide-gray-100/50"
              >
                <AnimatePresence mode="popLayout">
                  {invites?.map((invite) => (
                    <motion.tr
                      key={invite.id}
                      variants={rowVariants}
                      exit={{ opacity: 0, x: 20 }}
                      className="hover:bg-primary-50/5 transition-colors"
                    >
                      <td className="px-6 py-4 font-bold text-primary-950 font-mono">
                        {invite.email}
                      </td>
                      <td className="px-6 py-4">
                        {getRoleBadge(invite.role)}
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(invite.status)}
                      </td>
                      <td className="px-6 py-4 text-gray-500 font-semibold">
                        {invite.sentDate}
                      </td>
                      <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleResend(invite.id, invite.email)}
                          disabled={resendMutation.isPending || cancelMutation.isPending}
                          className="bg-white border-gray-150 hover:bg-gray-50 text-gray-700 text-[11px] font-bold py-1 px-2.5 inline-flex items-center gap-1.5"
                        >
                          <RefreshCw className={cn('h-3.5 w-3.5', resendMutation.isPending ? 'animate-spin' : '')} />
                          <span>Resend</span>
                        </Button>
                        
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleCancel(invite.id, invite.email)}
                          disabled={resendMutation.isPending || cancelMutation.isPending}
                          className="hover:bg-rose-50 text-rose-600 text-[11px] font-bold py-1 px-2.5 inline-flex items-center gap-1.5"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Cancel</span>
                        </Button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </motion.tbody>
            </table>
          </div>

          {/* Mobile Stacked Card View */}
          <div className="block md:hidden space-y-4">
            <AnimatePresence mode="popLayout">
              {invites?.map((invite) => (
                <motion.div
                  key={invite.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white border border-gray-100 rounded-2xl p-4 shadow-glass text-left space-y-3"
                >
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-primary-950 text-xs font-mono truncate max-w-[200px]">
                      {invite.email}
                    </span>
                    {getStatusBadge(invite.status)}
                  </div>

                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-gray-400">Target: {getRoleBadge(invite.role)}</span>
                    <span className="text-gray-400">Sent: {invite.sentDate}</span>
                  </div>

                  <div className="flex gap-2 pt-1.5 border-t border-gray-100/60">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleResend(invite.id, invite.email)}
                      className="flex-1 py-1.5 text-[11px] font-bold flex items-center justify-center gap-1.5"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Resend Invite</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleCancel(invite.id, invite.email)}
                      className="flex-1 py-1.5 text-[11px] font-bold hover:bg-rose-50 text-rose-600 flex items-center justify-center gap-1.5"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Cancel</span>
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </>
      )}
    </div>
  );
};
