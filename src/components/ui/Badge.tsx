import * as React from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'purple' | 'cyan';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'default',
  size = 'md',
  children,
  ...props
}) => {
  const baseStyle = 'inline-flex items-center font-medium rounded-full tracking-wide uppercase';
  
  const variants = {
    default: 'bg-gray-100 text-gray-700 border border-gray-200/50',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-200/50',
    warning: 'bg-amber-50 text-amber-700 border border-amber-200/50',
    error: 'bg-rose-50 text-rose-700 border border-rose-200/50',
    info: 'bg-sky-50 text-sky-700 border border-sky-200/50',
    purple: 'bg-violet-50 text-violet-700 border border-violet-200/50',
    cyan: 'bg-cyan-50 text-cyan-700 border border-cyan-200/50',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
  };

  return (
    <span
      className={cn(baseStyle, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </span>
  );
};
