import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Clipboard, FileText, Image as ImageIcon, Upload, X, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { InspectionCondition } from '../types/returns.types';
import { cn } from '@/utils/cn';

interface InspectionChecklistProps {
  returnId: string;
  onInspectSubmit: (variables: {
    condition: InspectionCondition;
    notes: string;
    photoName?: string;
    photoUrl?: string;
  }) => void;
  isSubmitting?: boolean;
}

export const InspectionChecklist: React.FC<InspectionChecklistProps> = ({
  returnId,
  onInspectSubmit,
  isSubmitting = false,
}) => {
  const [condition, setCondition] = useState<InspectionCondition>('Good');
  const [notes, setNotes] = useState('');
  
  // File evidence states
  const [photo, setPhoto] = useState<{ name: string; size: number; previewUrl: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const validTypes = ['image/jpeg', 'image/png'];
      const maxSize = 3 * 1024 * 1024; // 3MB

      if (!validTypes.includes(file.type)) {
        setErrorMsg('Invalid file format. Upload JPG or PNG only.');
        return;
      }

      if (file.size > maxSize) {
        setErrorMsg('File is too large. Maximum size allowed is 3MB.');
        return;
      }

      setPhoto({
        name: file.name,
        size: file.size,
        previewUrl: URL.createObjectURL(file)
      });
    }
  };

  const handleRemovePhoto = () => {
    if (photo?.previewUrl) {
      URL.revokeObjectURL(photo.previewUrl);
    }
    setPhoto(null);
    setErrorMsg(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notes.trim()) return;

    onInspectSubmit({
      condition,
      notes,
      photoName: photo?.name,
      photoUrl: photo?.previewUrl,
    });
  };

  const conditionOptions: { key: InspectionCondition; label: string; desc: string }[] = [
    { key: 'Good', label: 'Good / Resellable', desc: 'Item is in retail condition, tag intact.' },
    { key: 'Unopened', label: 'Unopened Box', desc: 'Customer did not open the seal. Perfect condition.' },
    { key: 'Damaged', label: 'Damaged Item', desc: 'Scratched, torn, or broken. Unfit for stock.' },
    { key: 'Missing Parts', label: 'Missing Accessories', desc: 'Item parts or box components are missing.' },
  ];

  return (
    <form onSubmit={handleSubmit} className="p-4.5 bg-gray-50/50 border border-gray-150 rounded-2xl text-left space-y-4">
      <div className="flex items-center gap-1.5 pb-2 border-b border-gray-150/40">
        <Clipboard className="h-4.5 w-4.5 text-primary-500" />
        <h5 className="font-heading font-extrabold text-sm text-primary-950">
          Warehouse Quality Inspection
        </h5>
      </div>

      {/* Product condition selection list */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
          Assess Product Condition
        </label>
        
        <div className="grid grid-cols-1 gap-2">
          {conditionOptions.map((opt) => {
            const active = condition === opt.key;
            return (
              <div
                key={opt.key}
                onClick={() => setCondition(opt.key)}
                className={cn(
                  'p-3 border rounded-xl flex items-center justify-between cursor-pointer select-none transition-all',
                  active 
                    ? 'border-primary-500 bg-primary-50/15' 
                    : 'border-gray-100 bg-white hover:bg-gray-50/40 hover:border-gray-250/30'
                )}
              >
                <div>
                  <span className="text-xs font-bold text-gray-900 block leading-tight">{opt.label}</span>
                  <span className="text-[10px] text-gray-400 font-semibold block mt-0.5">{opt.desc}</span>
                </div>
                
                {/* Checkmark indicator */}
                <div className={cn(
                  'h-5 w-5 rounded-full border flex items-center justify-center shrink-0 transition-colors',
                  active ? 'bg-primary-500 border-primary-500 text-white' : 'border-gray-300'
                )}>
                  {active && <Check className="h-3 w-3 stroke-3" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Notes textarea */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Inspection Notes</label>
        <textarea
          placeholder="Describe package condition, seals, contents audit, or restocking notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full bg-white border border-gray-100 rounded-xl p-3 text-xs font-semibold text-gray-700 shadow-xs focus:ring-1 focus:ring-primary-500 focus:outline-hidden min-h-16"
          disabled={isSubmitting}
          required
        />
      </div>

      {/* Photo uploader */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
          Upload Package Condition Evidence (Optional)
        </label>
        
        {photo ? (
          <div className="p-3 border border-gray-100 rounded-xl bg-white flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <img 
                src={photo.previewUrl} 
                alt="Inspection upload" 
                className="h-10 w-10 object-cover rounded-lg border border-gray-100 shrink-0"
              />
              <div className="min-w-0 text-left">
                <span className="text-xs font-bold text-gray-900 block truncate leading-tight">
                  {photo.name}
                </span>
                <span className="text-[10px] text-gray-400 font-semibold block mt-0.5">
                  {(photo.size / 1024).toFixed(0)} KB
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRemovePhoto}
              disabled={isSubmitting}
              className="p-1 rounded-lg hover:bg-rose-50 text-gray-400 hover:text-rose-600 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border border-dashed border-gray-200 rounded-xl py-3.5 px-4 flex items-center justify-center gap-2 bg-white hover:bg-gray-50/50 cursor-pointer transition-colors"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
              disabled={isSubmitting}
            />
            <Upload className="h-4 w-4 text-gray-400" />
            <span className="text-xs font-bold text-gray-500">Upload condition photo (Max 3MB)</span>
          </div>
        )}
        
        {errorMsg && (
          <div className="text-[10px] font-bold text-rose-600 flex items-center gap-1">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {errorMsg}
          </div>
        )}
      </div>

      {/* Action submit button */}
      <Button
        type="submit"
        disabled={isSubmitting || !notes.trim()}
        className="w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-1 text-xs"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Logging Inspection...
          </>
        ) : (
          'Log Inspection & Complete Audits'
        )}
      </Button>
    </form>
  );
};
