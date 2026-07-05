import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { History, User, Calendar, Activity, Database } from 'lucide-react';
import { useGetActivityLogs, useGetTeamMembers } from '../services/userManagementService';
import type { ActivityLogEntry } from '../types/userManagement.types';
import { Card } from '@/components/ui/Card';
import { cn } from '@/utils/cn';

export const ActivityLogList: React.FC = () => {
  const [filterEmail, setFilterEmail] = useState('');
  
  // Queries
  const { data: logs, isLoading: isLogsLoading } = useGetActivityLogs();
  const { data: members } = useGetTeamMembers();

  // Filter logs by selected email
  const filteredLogs = useMemo(() => {
    if (!logs) return [];
    if (!filterEmail) return logs;
    return logs.filter(log => log.userEmail === filterEmail);
  }, [logs, filterEmail]);

  // Group logs by date (static scannable headers)
  const groupedLogs = useMemo(() => {
    const groups: Record<string, ActivityLogEntry[]> = {};
    
    filteredLogs.forEach(entry => {
      // Split YYYY-MM-DD from HH:MM
      const datePart = entry.timestamp.split(' ')[0];
      
      // Convert to reader friendly date format
      const dateObj = new Date(datePart);
      const friendlyDate = isNaN(dateObj.getTime())
        ? datePart
        : dateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

      if (!groups[friendlyDate]) {
        groups[friendlyDate] = [];
      }
      groups[friendlyDate].push(entry);
    });

    return groups;
  }, [filteredLogs]);

  // Framer Motion entry settings
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { x: -10, opacity: 0 },
    show: { x: 0, opacity: 1, transition: { type: 'spring' as const, stiffness: 220, damping: 20 } }
  };

  return (
    <div className="space-y-6 text-left max-w-3xl mx-auto">
      {/* Header and User filter */}
      <div className="p-4 bg-white/70 backdrop-blur-md border border-gray-100 shadow-glass rounded-2xl flex flex-wrap gap-4 justify-between items-center">
        <div className="text-left">
          <h4 className="font-heading font-extrabold text-sm text-primary-950 flex items-center gap-1.5">
            <History className="h-4.5 w-4.5 text-primary-500" /> Account Security Audits
          </h4>
          <p className="text-[10px] text-gray-400 font-semibold mt-0.5">
            Chronological ledger logging updates, refunds, invitations, and role status alterations.
          </p>
        </div>

        {/* User dropdown selector */}
        <div className="flex flex-col gap-1 text-left min-w-[160px]">
          <span className="text-[9px] font-bold text-gray-400 uppercase">Filter by Member</span>
          <select
            value={filterEmail}
            onChange={(e) => setFilterEmail(e.target.value)}
            className="bg-white border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold text-gray-600 focus:outline-hidden cursor-pointer"
          >
            <option value="">All Personnel</option>
            {members?.map(m => (
              <option key={m.email} value={m.email}>{m.name} ({m.role})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Audit Log Timeline */}
      {isLogsLoading ? (
        <div className="space-y-6">
          {Array.from({ length: 2 }).map((_, idx) => (
            <div key={idx} className="space-y-3 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/4" />
              <div className="p-4 bg-white border border-gray-150 rounded-2xl h-14 w-full" />
            </div>
          ))}
        </div>
      ) : Object.keys(groupedLogs).length === 0 ? (
        <div className="py-12 border border-gray-100 rounded-3xl bg-white/50 text-center flex flex-col items-center justify-center">
          <Activity className="h-10 w-10 text-gray-300 mb-2 stroke-[1.5]" />
          <h4 className="font-heading font-extrabold text-sm text-primary-950">No Activity Logs</h4>
          <p className="text-xs text-gray-400 font-semibold mt-1">
            No audits registered matching selection filters.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedLogs).map(([date, entries]) => (
            <div key={date} className="space-y-3.5 text-left">
              {/* Date Header - Static, scannable */}
              <div className="flex items-center gap-1.5 px-1">
                <Calendar className="h-3.5 w-3.5 text-gray-400" />
                <span className="text-[10px] font-black text-gray-450 uppercase tracking-widest">
                  {date}
                </span>
              </div>

              {/* Entries list with staggers */}
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="space-y-2.5"
              >
                {entries.map((log) => (
                  <motion.div
                    key={log.id}
                    variants={itemVariants}
                    className="p-4 bg-white border border-gray-100 rounded-2xl shadow-xs flex items-center justify-between gap-4"
                  >
                    <div className="text-left space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900 text-xs truncate max-w-[140px] flex items-center gap-1">
                          <User className="h-3.5 w-3.5 text-gray-400 shrink-0" /> {log.userName}
                        </span>
                        <span className="text-[9px] font-mono text-gray-400 truncate max-w-[180px]">
                          ({log.userEmail})
                        </span>
                      </div>
                      <p className="text-xs text-gray-650 font-semibold leading-relaxed">
                        {log.action}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[9px] font-bold bg-primary-50 border border-primary-100 text-primary-600 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {log.module}
                      </span>
                      <span className="text-[9px] font-bold text-gray-400 block mt-1 font-mono">
                        {log.timestamp.split(' ')[1]}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
