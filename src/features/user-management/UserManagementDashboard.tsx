import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Key, 
  Activity, 
  MailOpen, 
  Plus, 
  CheckCircle2, 
  X, 
  UserCircle 
} from 'lucide-react';
import { 
  useGetTeamMembers, 
  useGetPendingInvites 
} from './services/userManagementService';
import { TeamMembersTable } from './TeamMembersTable';
import { PermissionMatrix } from './components/PermissionMatrix';
import { ActivityLogList } from './components/ActivityLogList';
import { PendingInvitations } from './components/PendingInvitations';
import { InviteMemberModal } from './components/InviteMemberModal';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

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

type TabKey = 'members' | 'permissions' | 'activity' | 'pending';

interface TabItem {
  key: TabKey;
  label: string;
  icon: React.ReactNode;
}

export const UserManagementDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('members');
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const tabRefs = useRef<Record<TabKey, HTMLButtonElement | null>>({
    members: null,
    permissions: null,
    activity: null,
    pending: null,
  });

  // Queries for header summary badges
  const { data: members, isLoading: isMembersLoading, refetch: refetchMembers } = useGetTeamMembers();
  const { data: invites, isLoading: isInvitesLoading, refetch: refetchInvites } = useGetPendingInvites();

  const tabs: TabItem[] = [
    { key: 'members', label: 'Active Team', icon: <Users className="h-4 w-4" /> },
    { key: 'permissions', label: 'Permission Matrix', icon: <Key className="h-4 w-4" /> },
    { key: 'activity', label: 'Activity Logs', icon: <Activity className="h-4 w-4" /> },
    { key: 'pending', label: 'Pending Invites', icon: <MailOpen className="h-4 w-4" /> },
  ];

  const currentTabIdx = tabs.findIndex(t => t.key === activeTab);

  // Keyboard navigation (ArrowLeft & ArrowRight)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    let nextIdx = currentTabIdx;

    if (e.key === 'ArrowRight') {
      nextIdx = (currentTabIdx + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (currentTabIdx - 1 + tabs.length) % tabs.length;
    } else {
      return;
    }

    e.preventDefault();
    const nextTabKey = tabs[nextIdx].key;
    setActiveTab(nextTabKey);

    setTimeout(() => {
      tabRefs.current[nextTabKey]?.focus();
    }, 50);
  };

  const handleActionSuccess = (message: string) => {
    setToastMessage(message);
    refetchMembers();
    refetchInvites();
    setTimeout(() => setToastMessage(null), 4000);
  };

  const activeCount = members?.length || 0;
  const pendingCount = invites?.length || 0;

  return (
    <div className="flex flex-col gap-6 text-left relative min-h-[calc(100vh-10rem)]">
      {/* Toast popup */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-full px-4"
          >
            <div className="bg-emerald-600 border border-emerald-500 text-white p-3.5 rounded-2xl flex items-center justify-between gap-3.5 shadow-2xl">
              <div className="flex items-center gap-2.5 min-w-0">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-100" />
                <p className="text-xs font-bold leading-relaxed truncate text-left">
                  {toastMessage}
                </p>
              </div>
              <button
                onClick={() => setToastMessage(null)}
                className="p-1 rounded-lg hover:bg-emerald-500 text-emerald-100 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header section with CTA */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-1 border-b border-gray-150/40">
        <div>
          <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">
            Multi-User Role Management
          </h1>
          <p className="text-sm text-gray-500 font-medium">Control workspace authorization, invite new teammates, and inspect system audit histories.</p>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
          {/* Summary counters */}
          <div className="hidden sm:flex flex-col text-right text-xs font-semibold">
            <span className="text-gray-700 font-bold">{activeCount} active members</span>
            <span className="text-gray-400 mt-0.5">{pendingCount} pending invites</span>
          </div>

          <Button
            onClick={() => setIsInviteOpen(true)}
            className="py-2.5 px-4 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-primary-500/10 shrink-0"
          >
            <Plus className="h-4 w-4" /> Invite Member
          </Button>
        </div>
      </div>

      {/* Tab bar header list */}
      <div 
        role="tablist" 
        aria-label="User Management Categories"
        onKeyDown={handleKeyDown}
        className="w-full border-b border-gray-150 flex overflow-x-auto scrollbar-none gap-2 shrink-0 py-1"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              ref={el => { tabRefs.current[tab.key] = el; }}
              role="tab"
              aria-selected={active}
              aria-controls={`user-panel-${tab.key}`}
              id={`user-tab-${tab.key}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'pb-3.5 px-4.5 text-xs font-bold border-b-2 transition-all cursor-pointer outline-hidden whitespace-nowrap flex items-center gap-1.5',
                active 
                  ? 'border-primary-500 text-primary-900' 
                  : 'border-transparent text-gray-400 hover:text-gray-600 hover:border-gray-200'
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div 
        id={`user-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`user-tab-${activeTab}`}
        className="flex-1 mt-1 min-h-[400px]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18 }}
            className="w-full"
          >
            {activeTab === 'members' && (
              <TeamMembersTable
                data={members || []}
                isLoading={isMembersLoading}
                onActionSuccess={handleActionSuccess}
              />
            )}

            {activeTab === 'permissions' && <PermissionMatrix />}

            {activeTab === 'activity' && <ActivityLogList />}

            {activeTab === 'pending' && (
              <PendingInvitations 
                onActionSuccess={handleActionSuccess}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Invite Modal */}
      <InviteMemberModal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        onSuccess={(email) => handleActionSuccess(`Workspace invitation successfully generated and sent to ${email}.`)}
      />
    </div>
  );
};
