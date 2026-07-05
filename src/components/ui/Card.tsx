import * as React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { AlertCircle, FileQuestion } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface CardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  variant?: 'default' | 'glass' | 'gradient' | 'flat';
  isHoverable?: boolean;
  isLoading?: boolean;
  error?: string | null;
  isEmpty?: boolean;
  emptyMessage?: string;
  disabled?: boolean;
  children?: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ 
    className, 
    variant = 'glass', 
    isHoverable = true, 
    isLoading = false, 
    error = null, 
    isEmpty = false, 
    emptyMessage = 'No data available at this time.', 
    disabled = false,
    children, 
    ...props 
  }, ref) => {

    const baseStyle = 'rounded-2xl p-6 transition-all duration-300 relative overflow-hidden';
    
    const variants = {
      default: 'bg-white border border-gray-200 shadow-premium',
      glass: 'glass-panel shadow-glass',
      gradient: 'gradient-border shadow-premium',
      flat: 'bg-gray-50 border border-gray-100',
    };

    const hoverClass = isHoverable && !disabled && !isLoading && !error && !isEmpty
      ? 'hover-lift cursor-pointer hover:border-primary-300'
      : '';

    // Loader skeleton placeholder
    if (isLoading) {
      return (
        <div ref={ref} className={cn(baseStyle, variants[variant], 'animate-pulse opacity-85', className)}>
          <div className="h-6 w-1/3 bg-gray-200 rounded-md mb-4" />
          <div className="h-4 w-full bg-gray-200 rounded-md mb-2" />
          <div className="h-4 w-5/6 bg-gray-200 rounded-md mb-2" />
          <div className="h-4 w-2/3 bg-gray-200 rounded-md" />
        </div>
      );
    }

    // Error State card
    if (error) {
      return (
        <div ref={ref} className={cn(baseStyle, 'bg-red-50/50 border border-red-200 text-red-900', className)}>
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-sm">Failed to load content</h4>
              <p className="text-xs text-red-700 mt-1">{error}</p>
            </div>
          </div>
        </div>
      );
    }

    // Empty State card
    if (isEmpty) {
      return (
        <div ref={ref} className={cn(baseStyle, variants[variant], 'flex flex-col items-center justify-center text-center py-8', className)}>
          <div className="h-12 w-12 rounded-full bg-primary-50 flex items-center justify-center mb-3">
            <FileQuestion className="h-6 w-6 text-primary-500" />
          </div>
          <p className="text-sm font-medium text-gray-500">{emptyMessage}</p>
        </div>
      );
    }

    return (
      <motion.div
        ref={ref}
        className={cn(
          baseStyle, 
          variants[variant], 
          hoverClass,
          disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
          className
        )}
        whileHover={isHoverable && !disabled && !isLoading && !error && !isEmpty ? { y: -3 } : undefined}
        transition={{ duration: 0.2 }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';
