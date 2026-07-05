import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Key, 
  Eye, 
  EyeOff, 
  Copy, 
  Check, 
  Trash2, 
  AlertTriangle,
  Loader2,
  X,
  Plus
} from 'lucide-react';
import { useGetAPIKeys, useRevokeKeyMutation } from '../services/apiManagementService';
import type { APIKey } from '../types/apiManagement.types';
import { GenerateKeyModal } from '../components/GenerateKeyModal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { copyToClipboard } from '../utils/clipboard';
import { cn } from '@/utils/cn';

export const APIKeysTab: React.FC = () => {
  const { data: keys, isLoading } = useGetAPIKeys();
  const revokeMutation = useRevokeKeyMutation();

  // Local UI states
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [copyStates, setCopyStates] = useState<Record<string, boolean>>({});
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [revokingKey, setRevokingKey] = useState<APIKey | null>(null);
  const [ariaAnnounce, setAriaAnnounce] = useState('');

  const toggleReveal = (id: string) => {
    setRevealedKeys(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = async (keyItem: APIKey) => {
    // Mock the unmasked key value for preseeded records
    const fullMockKey = keyItem.id === 'KEY-001'
      ? 'airb_live_67a8b9c10d2e3f4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v0w1x2y3z4a5b6c7d8e4f2a'
      : 'airb_test_12ab34cd56ef78gh90ij12kl34mn56op78qr90st12uv34wx56yz78ab90cd12ef90ea';

    const success = await copyToClipboard(fullMockKey);
    if (success) {
      setCopyStates(prev => ({ ...prev, [keyItem.id]: true }));
      setAriaAnnounce(`API Key for ${keyItem.name} copied to clipboard.`);
      setTimeout(() => {
        setCopyStates(prev => ({ ...prev, [keyItem.id]: false }));
        setAriaAnnounce('');
      }, 1500);
    }
  };

  const handleConfirmRevoke = () => {
    if (!revokingKey) return;
    revokeMutation.mutate(revokingKey.id, {
      onSuccess: () => {
        setAriaAnnounce(`API Key ${revokingKey.name} was successfully revoked.`);
        setRevokingKey(null);
        setTimeout(() => setAriaAnnounce(''), 2000);
      }
    });
  };

  return (
    <div className="space-y-6 text-left relative">
      {/* Screen reader announcements */}
      <div className="sr-only" aria-live="polite">
        {ariaAnnounce}
      </div>

      {/* Title block and generate action */}
      <div className="flex justify-between items-center gap-4">
        <div>
          <h3 className="font-heading font-extrabold text-sm text-primary-950">
            API Authorization Credentials
          </h3>
          <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
            Manage private API keys required to authenticate request calls. Keep credentials secure.
          </p>
        </div>

        <Button
          onClick={() => setIsGenerateOpen(true)}
          className="py-2 px-3.5 rounded-xl text-xs font-bold flex items-center gap-1 shrink-0 shadow-md shadow-primary-500/10"
        >
          <Plus className="h-4 w-4" /> Create Key
        </Button>
      </div>

      {/* Main Table Ledger */}
      {isLoading ? (
        <div className="border border-gray-100/60 rounded-3xl p-6 bg-white/70 backdrop-blur-md animate-pulse space-y-4">
          <div className="h-5 bg-gray-200 rounded w-1/4" />
          <div className="space-y-3">
            <div className="h-10 bg-gray-150 rounded" />
            <div className="h-10 bg-gray-150 rounded" />
          </div>
        </div>
      ) : !keys || keys.length === 0 ? (
        <Card isHoverable={false} className="py-12 border-gray-100 rounded-3xl text-center flex flex-col items-center justify-center bg-white/50">
          <Key className="h-10 w-10 text-gray-300 mb-2 stroke-[1.5]" />
          <h4 className="font-heading font-extrabold text-sm text-primary-950">No API Keys Generated</h4>
          <p className="text-xs text-gray-400 font-semibold mt-1">
            Generate your first API key to start connecting programmatically.
          </p>
        </Card>
      ) : (
        <div className="w-full overflow-x-auto rounded-3xl border border-gray-100 bg-white/70 backdrop-blur-md shadow-glass">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100 text-gray-500 font-bold">
                <th className="px-6 py-4">Label</th>
                <th className="px-6 py-4">Token Value</th>
                <th className="px-6 py-4">Created Date</th>
                <th className="px-6 py-4">Last Active</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/50">
              {keys.map((keyItem) => {
                const isRevealed = revealedKeys[keyItem.id] || false;
                const isCopied = copyStates[keyItem.id] || false;
                
                const mockFullKey = keyItem.id === 'KEY-001'
                  ? 'airb_live_67a8b9c10d2e3f4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v0w1x2y3z4a5b6c7d8e4f2a'
                  : 'airb_test_12ab34cd56ef78gh90ij12kl34mn56op78qr90st12uv34wx56yz78ab90cd12ef90ea';

                return (
                  <tr key={keyItem.id} className="hover:bg-primary-50/5 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-900">{keyItem.name}</td>
                    
                    {/* Key token with copy / reveal buttons */}
                    <td className="px-6 py-4 font-mono font-bold text-gray-600 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="inline-block max-w-[200px] truncate text-[11px]">
                          {isRevealed ? mockFullKey : keyItem.key}
                        </span>

                        {keyItem.status === 'Active' && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            {/* Reveal Toggle */}
                            <button
                              onClick={() => toggleReveal(keyItem.id)}
                              className="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-700 cursor-pointer outline-hidden"
                              aria-label={isRevealed ? `Hide API key for ${keyItem.name}` : `Show API key for ${keyItem.name}`}
                            >
                              {isRevealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>

                            {/* Copy button */}
                            <button
                              onClick={() => handleCopy(keyItem)}
                              className="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-700 cursor-pointer outline-hidden"
                              title="Copy API key"
                            >
                              {isCopied ? <Check className="h-4 w-4 text-emerald-600 stroke-[2.5]" /> : <Copy className="h-4 w-4" />}
                            </button>
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-4 text-gray-500 font-semibold">{keyItem.createdDate}</td>
                    <td className="px-6 py-4 text-gray-500 font-semibold">{keyItem.lastUsed}</td>
                    
                    <td className="px-6 py-4">
                      <Badge variant={keyItem.status === 'Active' ? 'success' : 'default'}>
                        {keyItem.status}
                      </Badge>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right">
                      {keyItem.status === 'Active' ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setRevokingKey(keyItem)}
                          className="bg-white border-gray-150 hover:bg-rose-50 hover:border-rose-200 text-gray-500 hover:text-rose-600 font-bold py-1 px-2.5 inline-flex items-center gap-1 rounded-xl"
                          aria-label={`Revoke API key for ${keyItem.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Revoke
                        </Button>
                      ) : (
                        <span className="text-[10px] text-gray-400 font-bold italic">Disabled</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* 1. Generate Key Modal */}
      <GenerateKeyModal
        isOpen={isGenerateOpen}
        onClose={() => setIsGenerateOpen(false)}
      />

      {/* 2. Revoke Key Confirmation Modal */}
      <AnimatePresence>
        {revokingKey && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setRevokingKey(null)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="bg-white rounded-3xl border border-gray-100 p-6 max-w-sm w-full z-10 space-y-4 shadow-2xl relative text-left"
            >
              <h5 className="font-heading font-extrabold text-sm text-primary-950 flex items-center gap-1.5 pb-2 border-b border-gray-100">
                <AlertTriangle className="h-4.5 w-4.5 text-rose-500" /> Revoke API Key
              </h5>

              <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                Are you sure you want to revoke access for <span className="text-primary-950 font-bold">{revokingKey.name}</span>?
                <br />
                <span className="text-rose-600 font-bold">This action cannot be undone.</span> Any applications currently using this key will immediately receive authentication errors.
              </p>

              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setRevokingKey(null)}
                  disabled={revokeMutation.isPending}
                  className="flex-1 py-2 text-xs rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleConfirmRevoke}
                  disabled={revokeMutation.isPending}
                  className="flex-1 py-2 text-xs rounded-xl bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center gap-1"
                >
                  {revokeMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Revoking...
                    </>
                  ) : (
                    'Confirm Revoke'
                  )}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
export default APIKeysTab;
