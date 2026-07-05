import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/utils/cn';

interface StatCardProps {
  title: string;
  value: number;
  isCurrency?: boolean;
  isPercentage?: boolean;
  subtext: string;
  icon: React.ReactNode;
  isLoading?: boolean;
  className?: string;
}

// Count-up component to animate numbers
const CountUp: React.FC<{ value: number; isCurrency?: boolean; isPercentage?: boolean }> = ({
  value,
  isCurrency = false,
  isPercentage = false,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => {
    if (isCurrency) {
      return formatCurrency(latest);
    }
    const roundedVal = Math.round(latest).toLocaleString('en-US');
    return isPercentage ? `${roundedVal}%` : roundedVal;
  });

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1], // easeOutExpo
    });
    return () => controls.stop();
  }, [value, motionValue]);

  useEffect(() => {
    return rounded.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = latest;
      }
    });
  }, [rounded]);

  const initialVal = isCurrency ? formatCurrency(0) : isPercentage ? '0%' : '0';
  return <span ref={ref}>{initialVal}</span>;
};

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  isCurrency = false,
  isPercentage = false,
  subtext,
  icon,
  isLoading = false,
  className,
}) => {
  if (isLoading) {
    return (
      <Card isHoverable={false} className={cn('h-32 flex flex-col justify-between p-5 animate-pulse bg-white/40 border border-gray-100/50', className)}>
        <div className="flex justify-between items-start">
          <div className="space-y-2 w-2/3">
            <div className="h-3 bg-gray-200/80 rounded w-1/2" />
            <div className="h-6 bg-gray-200/80 rounded w-3/4" />
          </div>
          <div className="h-8 w-8 bg-gray-200/80 rounded-lg" />
        </div>
        <div className="h-3 bg-gray-200/80 rounded w-5/6 mt-2" />
      </Card>
    );
  }

  return (
    <Card
      isHoverable
      className={cn(
        'h-32 flex flex-col justify-between p-5 glass-panel border border-white/40 shadow-glass relative overflow-hidden',
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

      <div className="relative z-10 flex justify-between items-start">
        <div className="text-left">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
            {title}
          </span>
          <h2 className="text-2xl font-extrabold text-primary-950 font-heading">
            <CountUp value={value} isCurrency={isCurrency} isPercentage={isPercentage} />
          </h2>
        </div>
        <div className="p-2.5 rounded-xl border bg-primary-50/50 border-primary-100/50 text-primary-500">
          {icon}
        </div>
      </div>

      <div className="relative z-10 text-[10px] text-gray-500 font-semibold flex items-center gap-1 mt-auto">
        {subtext}
      </div>
    </Card>
  );
};
