import * as React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading = false, disabled = false, children, ...props }, ref) => {
    
    // Core styling definitions based on variant
    const variants = {
      primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-sm',
      secondary: 'bg-secondary-500 text-white hover:bg-secondary-600 focus:ring-secondary-500 shadow-sm',
      accent: 'bg-accent-500 text-white hover:bg-accent-600 focus:ring-accent-500 shadow-sm',
      outline: 'border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 focus:ring-primary-500',
      ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:ring-gray-400',
      glass: 'glass-panel text-primary-950 hover:bg-white/90 border-white/50 focus:ring-primary-500 shadow-glass',
    };

    // Size definitions
    const sizes = {
      sm: 'px-3 py-1.5 text-xs font-medium rounded-lg',
      md: 'px-4 py-2 text-sm font-semibold rounded-xl',
      lg: 'px-6 py-3 text-base font-semibold rounded-xl',
      xl: 'px-8 py-4 text-lg font-bold rounded-2xl',
    };

    return (
      <motion.button
        ref={ref}
        disabled={disabled || isLoading}
        whileHover={!disabled && !isLoading ? { scale: 1.02, y: -1 } : undefined}
        whileTap={!disabled && !isLoading ? { scale: 0.98 } : undefined}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        className={cn(
          'relative inline-flex items-center justify-center font-sans transition-colors outline-hidden',
          'focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading && (
          <span className="absolute left-4 flex items-center justify-center">
            <Loader2 className="h-4 w-4 animate-spin text-current" />
          </span>
        )}
        <span className={cn('flex items-center gap-2 transition-transform', isLoading && 'pl-5')}>
          {children}
        </span>
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
