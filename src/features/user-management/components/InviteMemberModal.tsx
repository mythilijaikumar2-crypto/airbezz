import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2, Mail, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import type { UserRole } from '../types/userManagement.types';
import { useInviteMemberMutation } from '../services/userManagementService';

const inviteSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  role: z.enum(['admin', 'staff', 'finance', 'support']),
  note: z.string().optional(),
});

type InviteFormData = z.infer<typeof inviteSchema>;

interface InviteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (email: string) => void;
}

export const InviteMemberModal: React.FC<InviteMemberModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const inviteMutation = useInviteMemberMutation();
  const modalRef = useRef<HTMLDivElement>(null);

  // Form setup
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InviteFormData>({
    resolver: zodResolver(inviteSchema),
    defaultValues: {
      email: '',
      role: 'staff',
      note: '',
    }
  });

  // Focus trap inside the modal
  useEffect(() => {
    if (!isOpen) return;

    const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable && focusable.length > 0) {
      focusable[0].focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && focusable && focusable.length > 0) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          last.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const onSubmit = (data: InviteFormData) => {
    inviteMutation.mutate(
      {
        email: data.email,
        role: data.role,
        note: data.note,
      },
      {
        onSuccess: () => {
          onSuccess(data.email);
          reset();
          onClose();
        },
      }
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            ref={modalRef}
            initial={{ scale: 0.9, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="bg-white rounded-3xl border border-gray-100 shadow-2xl max-w-md w-full overflow-hidden z-10 text-left"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4.5 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary-500" />
                <h4 className="font-heading font-extrabold text-sm text-primary-950">Invite Team Member</h4>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer outline-hidden"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
              
              {/* Email */}
              <Input
                label="Email Address"
                placeholder="colleague@yourcompany.com"
                {...register('email')}
                error={errors.email?.message}
                disabled={inviteMutation.isPending}
              />

              {/* Role select */}
              <div className="flex flex-col gap-1 text-left">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Access Role</label>
                <select
                  {...register('role')}
                  disabled={inviteMutation.isPending}
                  className="w-full bg-white border border-gray-150 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-gray-700 shadow-xs focus:ring-1 focus:ring-primary-500 focus:outline-hidden cursor-pointer"
                >
                  <option value="staff">Staff (Logistics & Shipments)</option>
                  <option value="finance">Finance (Wallet, Bills, Invoices)</option>
                  <option value="support">Support Desk (NDR & Returns, Read-Only)</option>
                  <option value="admin">Administrator (Full Workspace Power)</option>
                </select>
                {errors.role && (
                  <span className="text-[10px] text-rose-500 font-bold block mt-1">{errors.role.message}</span>
                )}
              </div>

              {/* Welcome Note */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Welcome Message (Optional)</label>
                <textarea
                  placeholder="e.g. Hey! Welcome to our AIRBEEZ workspace. Let's manage our deliveries here..."
                  {...register('note')}
                  disabled={inviteMutation.isPending}
                  className="w-full bg-white border border-gray-150 rounded-xl p-3 text-xs font-semibold text-gray-700 shadow-xs focus:ring-1 focus:ring-primary-500 focus:outline-hidden min-h-16"
                />
              </div>

              {/* Security Warning note */}
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-2xl text-[10px] text-blue-700 font-medium flex gap-2">
                <ShieldAlert className="h-4.5 w-4.5 text-blue-500 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Invitations remain active for 7 days. You can cancel pending invites anytime from the list.
                </p>
              </div>

              {/* Actions Footer */}
              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  disabled={inviteMutation.isPending}
                  className="flex-1 py-2.5 text-xs rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={inviteMutation.isPending}
                  className="flex-1 py-2.5 text-xs rounded-xl flex items-center justify-center gap-1"
                >
                  {inviteMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Inviting...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" /> Send Invitation
                    </>
                  )}
                </Button>
              </div>

            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
