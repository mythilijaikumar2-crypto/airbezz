import React, { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Webhook as WebhookIcon, 
  Plus, 
  X, 
  Link, 
  ShieldAlert, 
  Loader2, 
  Globe,
  HelpCircle
} from 'lucide-react';
import { useGetWebhooks, useAddWebhookMutation } from '../services/apiManagementService';
import { WebhookCard } from '../components/WebhookCard';
import type { WebhookEvent } from '../types/apiManagement.types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { cn } from '@/utils/cn';

const webhookSchema = z.object({
  url: z.string().url('Please enter a valid HTTP/HTTPS endpoint URL'),
  events: z.array(z.string()).min(1, 'Please select at least one event type'),
  secretKey: z.string().optional(),
});

type WebhookFormData = z.infer<typeof webhookSchema>;

const AVAILABLE_EVENTS: WebhookEvent[] = [
  'shipment.created',
  'shipment.delivered',
  'ndr.raised',
  'refund.processed'
];

export const WebhooksTab: React.FC = () => {
  const { data: webhooks, isLoading } = useGetWebhooks();
  const addMutation = useAddWebhookMutation();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedEvents, setSelectedEvents] = useState<WebhookEvent[]>([]);
  const [ariaAnnounce, setAriaAnnounce] = useState('');

  const modalRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<WebhookFormData>({
    resolver: zodResolver(webhookSchema),
    defaultValues: { url: '', events: [], secretKey: '' }
  });

  // Focus trap for Add Webhook modal
  useEffect(() => {
    if (!isAddOpen) return;

    const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable && focusable.length > 0) {
      focusable[0].focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsAddOpen(false);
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
  }, [isAddOpen]);

  const handleToggleEvent = (ev: WebhookEvent) => {
    setSelectedEvents(prev => {
      const next = prev.includes(ev) ? prev.filter(e => e !== ev) : [...prev, ev];
      setValue('events', next, { shouldValidate: true });
      return next;
    });
  };

  const onSubmit = (data: WebhookFormData) => {
    addMutation.mutate({
      url: data.url,
      events: selectedEvents,
      secretKey: data.secretKey || undefined
    }, {
      onSuccess: () => {
        setAriaAnnounce(`Webhook for ${data.url} added successfully.`);
        reset();
        setSelectedEvents([]);
        setIsAddOpen(false);
        setTimeout(() => setAriaAnnounce(''), 2000);
      }
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const cardVariants = {
    hidden: { y: 10, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="space-y-6 text-left relative">
      {/* Screen reader live announcements */}
      <div className="sr-only" aria-live="polite">
        {ariaAnnounce}
      </div>

      {/* Header and Add button */}
      <div className="flex justify-between items-center gap-4">
        <div>
          <h3 className="font-heading font-extrabold text-sm text-primary-950">
            HTTP Event Webhook Endpoints
          </h3>
          <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
            Configure URL endpoints to receive payload notifications automatically when shipping events trigger.
          </p>
        </div>

        <Button
          onClick={() => setIsAddOpen(true)}
          className="py-2 px-3.5 rounded-xl text-xs font-bold flex items-center gap-1 shrink-0 shadow-md shadow-primary-500/10"
        >
          <Plus className="h-4 w-4" /> Add Webhook
        </Button>
      </div>

      {/* List content */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.from({ length: 2 }).map((_, idx) => (
            <div key={idx} className="h-44 rounded-3xl border border-gray-150 p-5 bg-white animate-pulse space-y-3">
              <div className="h-4 bg-gray-250 rounded w-3/4" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : !webhooks || webhooks.length === 0 ? (
        <Card isHoverable={false} className="py-12 border-gray-100 rounded-3xl text-center flex flex-col items-center justify-center bg-white/50">
          <WebhookIcon className="h-10 w-10 text-gray-300 mb-2 stroke-[1.5]" />
          <h4 className="font-heading font-extrabold text-sm text-primary-950">No Webhooks Configured</h4>
          <p className="text-xs text-gray-400 font-semibold mt-1">
            Configure a webhook subscription to listen for real-time order updates.
          </p>
        </Card>
      ) : (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start"
        >
          {webhooks.map((wh) => (
            <motion.div key={wh.id} variants={cardVariants}>
              <WebhookCard webhook={wh} />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Add Webhook Input Modal */}
      <AnimatePresence>
        {isAddOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            {/* Modal */}
            <motion.div
              ref={modalRef}
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="bg-white rounded-3xl border border-gray-100 p-6 max-w-md w-full z-10 space-y-4 shadow-2xl relative text-left"
            >
              <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                <h5 className="font-heading font-extrabold text-sm text-primary-950 flex items-center gap-1.5">
                  <Globe className="h-4.5 w-4.5 text-primary-500" /> Configure Webhook Subscription
                </h5>
                <button
                  onClick={() => setIsAddOpen(false)}
                  className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer outline-hidden"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                  label="Destination URL"
                  placeholder="https://api.yourdomain.com/webhooks/shipments"
                  {...register('url')}
                  error={errors.url?.message}
                  disabled={addMutation.isPending}
                />

                {/* Event checklist multi selector */}
                <div className="space-y-2 text-left">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">
                    Event Subscriptions
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {AVAILABLE_EVENTS.map((ev) => {
                      const isSelected = selectedEvents.includes(ev);
                      return (
                        <div
                          key={ev}
                          onClick={() => !addMutation.isPending && handleToggleEvent(ev)}
                          className={cn(
                            'p-2 border rounded-xl flex items-center gap-2 cursor-pointer transition-all select-none',
                            isSelected 
                              ? 'bg-primary-500/5 border-primary-400 text-primary-950' 
                              : 'border-gray-150 hover:bg-gray-50 text-gray-600'
                          )}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            readOnly
                            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 h-4 w-4 cursor-pointer"
                          />
                          <span className="text-[10px] font-bold lowercase truncate">{ev}</span>
                        </div>
                      );
                    })}
                  </div>
                  {errors.events && (
                    <span className="text-[10px] font-bold text-rose-500 block">{errors.events.message}</span>
                  )}
                </div>

                <Input
                  label="Signing Secret (Optional)"
                  placeholder="whsec_xxxxx"
                  {...register('secretKey')}
                  error={errors.secretKey?.message}
                  disabled={addMutation.isPending}
                />

                <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">
                  Provide an optional secret token to verify payload authenticity using HMAC-SHA256 headers.
                </p>

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsAddOpen(false)}
                    disabled={addMutation.isPending}
                    className="flex-1 py-2 text-xs rounded-xl"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={addMutation.isPending}
                    className="flex-1 py-2 text-xs rounded-xl flex items-center justify-center gap-1.5"
                  >
                    {addMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Registering...
                      </>
                    ) : (
                      'Save Configuration'
                    )}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
export default WebhooksTab;
