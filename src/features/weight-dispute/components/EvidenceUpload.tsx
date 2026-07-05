import React, { useState, useRef } from 'react';
import { Upload, X, FileText, Image as ImageIcon, AlertCircle } from 'lucide-react';
import type { DisputeEvidence } from '../types/dispute.types';
import { cn } from '@/utils/cn';

interface EvidenceUploadProps {
  evidence: DisputeEvidence[];
  onChange: (evidence: DisputeEvidence[]) => void;
  error?: string;
  disabled?: boolean;
}

export const EvidenceUpload: React.FC<EvidenceUploadProps> = ({
  evidence,
  onChange,
  error,
  disabled = false,
}) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // File validator
  const validateAndAddFiles = (files: FileList) => {
    setValidationError(null);
    const validExtensions = ['image/jpeg', 'image/png', 'application/pdf'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    const newEvidence: DisputeEvidence[] = [...evidence];
    let hasError = false;

    Array.from(files).forEach((file) => {
      if (!validExtensions.includes(file.type)) {
        setValidationError('Unsupported file format. Please upload JPG, PNG or PDF only.');
        hasError = true;
        return;
      }

      if (file.size > maxSize) {
        setValidationError('File is too large. Maximum size allowed is 5MB.');
        hasError = true;
        return;
      }

      // Check if file is already added
      const isDuplicate = evidence.some(
        (item) => item.fileName === file.name && item.fileSize === file.size
      );
      if (isDuplicate) return;

      // Create preview URL
      const previewUrl = file.type.startsWith('image/') 
        ? URL.createObjectURL(file) 
        : ''; // No preview for PDF, display icon

      newEvidence.push({
        id: Math.random().toString(36).substring(7),
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        previewUrl,
        fileObject: file,
      });
    });

    if (!hasError) {
      onChange(newEvidence);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (disabled) return;
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndAddFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (e.target.files && e.target.files.length > 0) {
      validateAndAddFiles(e.target.files);
    }
  };

  const handleRemoveFile = (id: string, previewUrl: string) => {
    if (disabled) return;
    // Release preview blob from browser memory
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    const updated = evidence.filter((item) => item.id !== id);
    onChange(updated);
  };

  const triggerFileInput = () => {
    if (disabled) return;
    fileInputRef.current?.click();
  };

  // Convert bytes to human readable string
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = 1;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-4 text-left">
      <div>
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
          Upload Evidence Proof Documents
        </label>
        <span className="text-[11px] text-gray-400 font-semibold block leading-relaxed mb-3">
          Upload packaging photos, product catalog dimensions, scales weight photos, or cargo invoices. Max size 5MB (JPG, PNG, PDF).
        </span>
      </div>

      {/* Drag & Drop uploader area */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={triggerFileInput}
        onKeyDown={(e) => e.key === 'Enter' && triggerFileInput()}
        tabIndex={disabled ? -1 : 0}
        role="button"
        aria-label="Upload files by dragging or clicking here"
        className={cn(
          'border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 outline-hidden select-none',
          isDragActive 
            ? 'border-primary-500 bg-primary-50/20' 
            : 'border-gray-200 bg-gray-50/30 hover:bg-gray-50 hover:border-gray-300',
          disabled && 'opacity-50 cursor-not-allowed pointer-events-none'
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".jpg,.jpeg,.png,.pdf"
          onChange={handleFileSelect}
          className="hidden"
          disabled={disabled}
        />
        <div className="p-3 bg-white border border-gray-100 rounded-xl text-primary-500 shadow-xs mb-3">
          <Upload className="h-5 w-5" />
        </div>
        <p className="text-xs font-bold text-primary-950">
          Drag & drop evidence here, or <span className="text-primary-600">browse files</span>
        </p>
        <p className="text-[10px] text-gray-400 font-semibold mt-1">
          JPG, PNG, PDF up to 5MB
        </p>
      </div>

      {/* Validation / Hook Form error messages */}
      {(validationError || error) && (
        <div className="p-3 bg-rose-50 text-rose-700 rounded-xl text-xs font-bold flex items-center gap-1.5 border border-rose-200/50">
          <AlertCircle className="h-4.5 w-4.5 shrink-0" />
          <span>{validationError || error}</span>
        </div>
      )}

      {/* File preview list */}
      {evidence.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {evidence.map((file) => {
            const isImage = file.fileType.startsWith('image/');
            return (
              <div 
                key={file.id} 
                className="p-3 border border-gray-100 rounded-xl bg-white flex items-center justify-between gap-3 shadow-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Thumbnail / Doc Icon */}
                  {isImage && file.previewUrl ? (
                    <img 
                      src={file.previewUrl} 
                      alt={file.fileName} 
                      className="h-10 w-10 object-cover rounded-lg border border-gray-100 shrink-0"
                    />
                  ) : (
                    <div className="h-10 w-10 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center border border-purple-100 shrink-0">
                      <FileText className="h-5 w-5" />
                    </div>
                  )}
                  <div className="min-w-0 text-left">
                    <span className="text-xs font-bold text-gray-900 block truncate leading-tight">
                      {file.fileName}
                    </span>
                    <span className="text-[10px] text-gray-400 font-semibold block mt-0.5">
                      {formatBytes(file.fileSize)}
                    </span>
                  </div>
                </div>
                
                <button
                  type="button"
                  onClick={() => handleRemoveFile(file.id, file.previewUrl)}
                  disabled={disabled}
                  className="p-1 rounded-lg hover:bg-rose-50 text-gray-400 hover:text-rose-600 transition-colors cursor-pointer outline-hidden shrink-0"
                  aria-label={`Remove file ${file.fileName}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
