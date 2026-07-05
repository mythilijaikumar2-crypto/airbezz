import React, { useState } from 'react';
import { 
  Phone, 
  MessageSquare, 
  Send,
  MessageCircle,
  Clock,
  User,
  Plus,
  Loader2
} from 'lucide-react';
import { SlideOverDrawer } from '@/components/ui/SlideOverDrawer';
import { Button } from '@/components/ui/Button';
import { useLogContactMutation } from '../services/ndrService';
import type { NDRRecord } from '../types/ndr.types';
import { cn } from '@/utils/cn';

interface ContactLogDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  ndr: NDRRecord | null;
}

export const ContactLogDrawer: React.FC<ContactLogDrawerProps> = ({
  isOpen,
  onClose,
  ndr,
}) => {
  const [channel, setChannel] = useState<'Call' | 'SMS' | 'WhatsApp'>('Call');
  const [outcome, setOutcome] = useState('');
  const [customOutcome, setCustomOutcome] = useState('');

  const logMutation = useLogContactMutation();

  if (!ndr) return null;

  const handleSubmitLog = (e: React.FormEvent) => {
    e.preventDefault();
    const finalOutcome = outcome === 'Other' ? customOutcome : outcome;
    if (!finalOutcome.trim()) return;

    logMutation.mutate(
      {
        orderId: ndr.id,
        channel,
        outcome: finalOutcome,
      },
      {
        onSuccess: () => {
          setOutcome('');
          setCustomOutcome('');
        },
      }
    );
  };

  const getChannelIcon = (c: 'Call' | 'SMS' | 'WhatsApp') => {
    switch (c) {
      case 'Call':
        return <Phone className="h-4 w-4" />;
      case 'SMS':
        return <MessageSquare className="h-4 w-4" />;
      case 'WhatsApp':
        return <MessageCircle className="h-4 w-4" />;
    }
  };

  const getChannelColor = (c: 'Call' | 'SMS' | 'WhatsApp') => {
    switch (c) {
      case 'Call':
        return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'SMS':
        return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'WhatsApp':
        return 'bg-emerald-50 text-emerald-600 border-emerald-100';
    }
  };

  const outcomesList = [
    'No response / Call unanswered',
    'Customer requested delivery next day',
    'Incorrect contact number',
    'Refused delivery / Cash not ready',
    'Address verified and corrected',
    'Other',
  ];

  return (
    <SlideOverDrawer
      isOpen={isOpen}
      onClose={onClose}
      title={`Communication Logs - ${ndr.id}`}
    >
      <div className="space-y-6 text-left">
        {/* Customer Quick Details Card */}
        <div className="p-4 bg-gray-50 border border-gray-100 rounded-2xl">
          <h4 className="font-heading font-extrabold text-sm text-primary-950">
            {ndr.customerName}
          </h4>
          <p className="text-xs text-gray-500 font-semibold mt-1 flex items-center gap-1">
            <Phone className="h-3.5 w-3.5 text-gray-400" /> {ndr.customerPhone}
          </p>
          <div className="mt-3 flex gap-2">
            <span className="text-[10px] font-bold text-gray-400 bg-white border border-gray-200/50 rounded-lg px-2.5 py-1">
              Pincode: {ndr.pincode}
            </span>
            <span className="text-[10px] font-bold text-gray-400 bg-white border border-gray-200/50 rounded-lg px-2.5 py-1">
              Courier: {ndr.courier}
            </span>
          </div>
        </div>

        {/* Action Form: Log New Attempt */}
        <form onSubmit={handleSubmitLog} className="space-y-4 pt-2">
          <h5 className="text-xs font-bold text-primary-950 uppercase tracking-wider flex items-center gap-1">
            <Plus className="h-4 w-4 text-primary-500" /> Log Communication Attempt
          </h5>

          {/* Channel selector */}
          <div className="flex gap-2">
            {(['Call', 'SMS', 'WhatsApp'] as const).map((ch) => {
              const active = channel === ch;
              return (
                <button
                  type="button"
                  key={ch}
                  onClick={() => setChannel(ch)}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer outline-hidden',
                    active 
                      ? 'bg-primary-500 text-white border-primary-500 shadow-sm' 
                      : 'bg-white text-gray-600 border-gray-100 hover:bg-gray-50'
                  )}
                >
                  {getChannelIcon(ch)}
                  <span>{ch}</span>
                </button>
              );
            })}
          </div>

          {/* Outcome selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Select Outcome</label>
            <select
              value={outcome}
              onChange={(e) => setOutcome(e.target.value)}
              className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-gray-700 shadow-xs focus:outline-hidden focus:ring-1 focus:ring-primary-500"
              required
            >
              <option value="">-- Choose outcome --</option>
              {outcomesList.map(o => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>

          {/* Custom Outcome Text Box (Only visible if 'Other' is picked) */}
          {outcome === 'Other' && (
            <div className="flex flex-col gap-1.5 animate-fadeIn">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Custom Outcome Details</label>
              <input
                type="text"
                placeholder="Type communication details..."
                value={customOutcome}
                onChange={(e) => setCustomOutcome(e.target.value)}
                className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2 text-xs font-semibold text-gray-700 shadow-xs focus:outline-hidden focus:ring-1 focus:ring-primary-500"
                required
              />
            </div>
          )}

          {/* Submit button */}
          <Button
            type="submit"
            disabled={logMutation.isPending}
            className="w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-1.5 text-xs shadow-md shadow-primary-500/10"
          >
            {logMutation.isPending ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Logging...
              </>
            ) : (
              <>
                <Send className="h-3.5 w-3.5" /> Log Communication
              </>
            )}
          </Button>
        </form>

        {/* Timeline Logs */}
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <h5 className="text-xs font-bold text-primary-950 uppercase tracking-wider">
            History Timeline
          </h5>

          {ndr.contactLogs.length === 0 ? (
            <p className="text-xs text-gray-400 font-semibold py-4 text-center">No communication logs recorded yet.</p>
          ) : (
            <div className="relative pl-6 border-l border-gray-100 space-y-5 ml-3.5 text-left">
              {ndr.contactLogs.map((log) => (
                <div key={log.id} className="relative">
                  {/* Timeline bullet icon */}
                  <span className={cn(
                    'absolute -left-9.5 top-0.5 p-1 rounded-full border flex items-center justify-center',
                    getChannelColor(log.channel)
                  )}>
                    {getChannelIcon(log.channel)}
                  </span>

                  <div>
                    <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1">
                      <Clock className="h-3 w-3 shrink-0" />
                      {new Date(log.timestamp).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    <p className="text-xs text-gray-700 font-semibold mt-1">
                      {log.outcome}
                    </p>
                    <span className="text-[9px] font-bold text-gray-400 bg-gray-50 border border-gray-200/40 rounded px-1.5 py-0.5 mt-1.5 inline-flex items-center gap-0.5">
                      <User className="h-2.5 w-2.5 shrink-0" /> {log.loggedBy}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </SlideOverDrawer>
  );
};
