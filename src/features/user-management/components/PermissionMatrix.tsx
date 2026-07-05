import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Eye, HelpCircle } from 'lucide-react';
import { rolePermissionsList } from '../constants/rolePermissions';
import type { PermissionAccess } from '../types/userManagement.types';
import { Card } from '@/components/ui/Card';
import { cn } from '@/utils/cn';

export const PermissionMatrix: React.FC = () => {
  
  const getAccessIcon = (access: PermissionAccess) => {
    switch (access) {
      case 'full':
        return (
          <div className="flex flex-col items-center gap-1 text-emerald-600 font-bold" aria-label="Full Access">
            <Check className="h-5 w-5 stroke-[2.5]" />
            <span className="text-[9px] uppercase tracking-wider">Full Access</span>
          </div>
        );
      case 'read':
        return (
          <div className="flex flex-col items-center gap-1 text-blue-600 font-bold" aria-label="View Only">
            <Eye className="h-4.5 w-4.5" />
            <span className="text-[9px] uppercase tracking-wider">View Only</span>
          </div>
        );
      case 'none':
        return (
          <div className="flex flex-col items-center gap-1 text-rose-500 font-bold" aria-label="No Access">
            <X className="h-5 w-5" />
            <span className="text-[9px] uppercase tracking-wider">No Access</span>
          </div>
        );
      default:
        return null;
    }
  };

  // Stagger configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const cellVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { type: 'spring' as const, stiffness: 200, damping: 15 } }
  };

  return (
    <div className="space-y-6 text-left max-w-4xl mx-auto">
      <div>
        <h4 className="font-heading font-extrabold text-sm text-primary-950">
          Global Workspace Permission Matrix
        </h4>
        <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
          Review default system authorization paths mapping platform modules to active personnel roles. Permissions are non-customizable.
        </p>
      </div>

      {/* Grid wrapper - scrollable on mobile, first column sticky */}
      <div className="w-full overflow-x-auto rounded-3xl border border-gray-100 shadow-glass bg-white/70 backdrop-blur-md">
        <table className="w-full border-collapse text-left text-xs min-w-[600px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase sticky left-0 bg-gray-50/90 z-20 border-r border-gray-150 w-[180px]">
                Platform Module
              </th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase text-center">
                Admin
              </th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase text-center">
                Staff
              </th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase text-center">
                Finance
              </th>
              <th className="px-6 py-4 font-semibold text-gray-500 tracking-wider text-xs uppercase text-center">
                Support Desk
              </th>
            </tr>
          </thead>
          
          <motion.tbody 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="divide-y divide-gray-100/50"
          >
            {rolePermissionsList.map((row) => (
              <tr key={row.module} className="hover:bg-primary-50/5 transition-colors">
                {/* Module title: sticky left */}
                <td className="px-6 py-4 font-bold text-gray-900 sticky left-0 bg-white hover:bg-primary-50/5 z-10 border-r border-gray-150">
                  {row.module}
                </td>
                
                {/* Admin cell */}
                <td className="px-6 py-4 text-center">
                  <motion.div variants={cellVariants} className="inline-block">
                    {getAccessIcon(row.admin)}
                  </motion.div>
                </td>

                {/* Staff cell */}
                <td className="px-6 py-4 text-center">
                  <motion.div variants={cellVariants} className="inline-block">
                    {getAccessIcon(row.staff)}
                  </motion.div>
                </td>

                {/* Finance cell */}
                <td className="px-6 py-4 text-center">
                  <motion.div variants={cellVariants} className="inline-block">
                    {getAccessIcon(row.finance)}
                  </motion.div>
                </td>

                {/* Support cell */}
                <td className="px-6 py-4 text-center">
                  <motion.div variants={cellVariants} className="inline-block">
                    {getAccessIcon(row.support)}
                  </motion.div>
                </td>
              </tr>
            ))}
          </motion.tbody>
        </table>
      </div>

      {/* Role explanation footers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <Card isHoverable={false} className="p-3.5 bg-gray-50 border-gray-100/80 text-left text-xs space-y-1">
          <span className="font-bold text-purple-700">Admin</span>
          <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">
            Full capabilities across shipments, financial wallets, routing setup, and platform user control.
          </p>
        </Card>

        <Card isHoverable={false} className="p-3.5 bg-gray-50 border-gray-100/80 text-left text-xs space-y-1">
          <span className="font-bold text-blue-700">Staff</span>
          <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">
            Authorized to book shipments, manifest orders, and inspect returns. Excluded from bills/wallet.
          </p>
        </Card>

        <Card isHoverable={false} className="p-3.5 bg-gray-50 border-gray-100/80 text-left text-xs space-y-1">
          <span className="font-bold text-emerald-700">Finance</span>
          <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">
            Manages payments, invoices, cash-on-delivery (COD), and duty audits. Excluded from dispatch.
          </p>
        </Card>

        <Card isHoverable={false} className="p-3.5 bg-gray-50 border-gray-100/80 text-left text-xs space-y-1">
          <span className="font-bold text-gray-700">Support Desk</span>
          <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">
            Audits tracking status, addresses delivery NDR flags, and resolves return timelines. Read-only elsewhere.
          </p>
        </Card>
      </div>
    </div>
  );
};
