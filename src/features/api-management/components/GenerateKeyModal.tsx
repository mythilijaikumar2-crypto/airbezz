import React, { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, ShieldAlert, Loader2, Key, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useGenerateKeyMutation } from '../services/apiManagementService';
import { copyToClipboard } from '../utils/clipboard';
import { cn } from '@/utils/cn';

const keySchema = z.object({
  name: z.string().min(1, 'API Key label is required'),
});

type KeyFormData = z.infer<typeof keySchema>;

interface GenerateKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GenerateKeyModal: React.FC<GenerateKeyModalProps> = ({
  isOpen,
  onClose,
}) => {
  const generateMutation = useGenerateKeyMutation();
  
  // Modal layout states: 'input' | 'reveal'
  const [modalStage, setModalStage] = useState<'input' | 'reveal'>('input');
  const [generatedKey, setGeneratedKey] = useState<string>('');
  const [isCopied, setIsCopied] = useState(false);
  const [ariaAnnounce, setAriaAnnounce] = useState('');

  const modalRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<KeyFormData>({
    resolver: zodResolver(keySchema),
    defaultValues: { name: '' }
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
        // Only allow Escape to close if they aren't on the critical reveal stage
        if (modalStage === 'input') {
          onClose();
        }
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
  }, [isOpen, onClose, modalStage]);

  const onSubmit = (data: KeyFormData) => {
    generateMutation.mutate(data.name, {
      onSuccess: (keyData) => {
        setGeneratedKey(keyData.rawKey || '');
        setModalStage('reveal');
      }
    });
  };

  const handleCopy = async () => {
    if (!generatedKey) return;
    const success = await copyToClipboard(generatedKey);
    if (success) {
      setIsCopied(true);
      setAriaAnnounce('API Key copied to clipboard successfully.');
      setTimeout(() => {
        setIsCopied(false);
        setAriaAnnounce('');
      }, 1500);
    }
  };

  const handleClose = () => {
    reset();
    setModalStage('input');
    setGeneratedKey('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Accessibility aria-live announcer */}
          <div className="sr-only" aria-live="assertive">
            {ariaAnnounce}
          </div>

          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => modalStage === 'input' && onClose()}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
          />

          {/* Modal Container */}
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
                <Key className="h-5 w-5 text-primary-500" />
                <h4 className="font-heading font-extrabold text-sm text-primary-950">
                  {modalStage === 'input' ? 'Generate API Key' : 'API Key Generated'}
                </h4>
              </div>
              
              {modalStage === 'input' && (
                <button
                  onClick={onClose}
                  className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer outline-hidden"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Inner crossfade stage panel */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                {modalStage === 'input' ? (
                  /* Stage 1: Form Inputs */
                  <motion.form
                    key="stage-input"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.15 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                  >
                    <Input
                      label="Key Label / Purpose"
                      placeholder="e.g. Shopify Webhook Sync"
                      {...register('name')}
                      error={errors.name?.message}
                      disabled={generateMutation.isPending}
                    />

                    <p className="text-[11px] text-gray-400 font-semibold leading-relaxed">
                      API keys are secret credentials. Choose a label to identify this key inside usage audits.
                    </p>

                    <div className="flex gap-3 pt-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        disabled={generateMutation.isPending}
                        className="flex-1 py-2.5 text-xs rounded-xl"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={generateMutation.isPending}
                        className="flex-1 py-2.5 text-xs rounded-xl flex items-center justify-center gap-1.5"
                      >
                        {generateMutation.isPending ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" /> Generating...
                          </>
                        ) : (
                          'Generate Key'
                        )}
                      </Button>
                    </div>
                  </motion.form>
                ) : (
                  /* Stage 2: One-Time Reveal Panel */
                  <motion.div
                    key="stage-reveal"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-5 text-left"
                  >
                    {/* Security Warning banner */}
                    <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex gap-3 text-rose-700">
                      <ShieldAlert className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="text-xs font-heading font-black block">Warning: Keep this key safe!</span>
                        <p className="text-[10px] font-semibold leading-relaxed">
                          For security, this credential will be displayed ONLY ONCE. You will not be able to retrieve it again.
                        </p>
                      </div>
                    </div>

                    {/* Display Key box */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">API Access Token</label>
                      <div className="p-3.5 bg-gray-50 border border-gray-150 rounded-2xl flex items-center justify-between gap-3 shadow-xs">
                        <span className="font-mono text-xs font-bold text-gray-700 truncate max-w-[280px]">
                          {generatedKey}
                        </span>
                        
                        <button
                          onClick={handleCopy}
                          className={cn(
                            'p-2 rounded-xl border transition-all shrink-0 cursor-pointer outline-hidden',
                            isCopied 
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                              : 'bg-white border-gray-150 text-gray-400 hover:text-primary-600 hover:border-primary-100'
                          )}
                          title="Copy API key to clipboard"
                        >
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={isCopied ? 'copied' : 'copy'}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.8 }}
                              transition={{ duration: 0.15 }}
                            >
                              {isCopied ? <Check className="h-4 w-4 stroke-[2.5]" /> : <Copy className="h-4 w-4" />}
                            </motion.div>
                          </AnimatePresence>
                        </button>
                      </div>
                    </div>

                    <Button
                      onClick={handleClose}
                      className="w-full py-2.5 rounded-xl font-bold text-xs"
                    >
                      Done, I have saved the Key
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
