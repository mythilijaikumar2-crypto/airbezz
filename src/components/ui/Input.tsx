import * as React from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', label, helperText, error, isLoading = false, leftIcon, rightIcon, disabled, id, ...props }, ref) => {
    
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    return (
      <div className="w-full flex flex-col gap-1.5 text-left">
        {label && (
          <label 
            htmlFor={inputId} 
            className="text-xs font-semibold text-gray-700 tracking-wide uppercase"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <span className="absolute left-3.5 text-gray-400 select-none pointer-events-none">
              {leftIcon}
            </span>
          )}

          <input
            id={inputId}
            ref={ref}
            type={type}
            disabled={disabled || isLoading}
            aria-invalid={!!error}
            aria-describedby={cn(
              error && errorId,
              helperText && helperId
            ) || undefined}
            className={cn(
              'w-full font-sans text-sm px-4 py-3 bg-white/70 border border-gray-200 rounded-xl outline-hidden transition-all',
              'focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 focus:bg-white',
              'hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50',
              leftIcon && 'pl-10',
              (rightIcon || isLoading) && 'pr-10',
              error && 'border-red-300 focus:border-red-500 focus:ring-red-500/10 hover:border-red-400',
              className
            )}
            {...props}
          />

          {(rightIcon || isLoading) && (
            <span className="absolute right-3.5 text-gray-400 select-none">
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin text-primary-500" />
              ) : (
                rightIcon
              )}
            </span>
          )}
        </div>

        {error ? (
          <div id={errorId} className="flex items-center gap-1 text-xs text-red-600 font-medium">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{error}</span>
          </div>
        ) : helperText ? (
          <p id={helperId} className="text-xs text-gray-400">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
