import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/utils/cn';

interface StatCardProps {
  title: string;
  value: number;
  formatter: (val: number) => string;
  subtext: string;
  icon: React.ReactNode;
  isCountdown?: boolean;
  countdownDate?: string;
  isLoading?: boolean;
  className?: string;
}

// Reusable Framer Motion Count-up component to animate numbers on mount
const CountUp: React.FC<{ value: number; formatter: (val: number) => string }> = ({ value, formatter }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => formatter(latest));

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

  return <span ref={ref}>{formatter(0)}</span>;
};

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  formatter,
  subtext,
  icon,
  isCountdown = false,
  countdownDate,
  isLoading = false,
  className,
}) => {
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    if (!isCountdown || !countdownDate) return;

    const calculateTimeLeft = () => {
      const difference = +new Date(countdownDate) - +new Date();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setIsUrgent(true);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
      
      // Urgent if less than 2 days (48 hours)
      setIsUrgent(days < 2);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [isCountdown, countdownDate]);

  if (isLoading) {
    return (
      <Card isHoverable={false} className={cn('h-36 flex flex-col justify-between p-6 animate-pulse bg-white/40 border border-gray-100/50', className)}>
        <div className="flex justify-between items-start">
          <div className="space-y-2 w-2/3">
            <div className="h-3 bg-gray-200/80 rounded w-1/2" />
            <div className="h-7 bg-gray-200/80 rounded w-3/4" />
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
        'h-36 flex flex-col justify-between p-6 glass-panel border border-white/40 shadow-glass relative overflow-hidden',
        isCountdown && isUrgent ? 'ring-1 ring-amber-500/30' : '',
        className
      )}
    >
      {/* Glossy overlay background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

      <div className="relative z-10 flex justify-between items-start">
        <div className="text-left">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
            {title}
          </span>
          
          {isCountdown && timeLeft ? (
            <div className="flex items-baseline">
              {isUrgent ? (
                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                  className="text-2xl font-extrabold font-heading text-amber-500 flex items-baseline gap-1"
                >
                  <span>{timeLeft.days}d</span>
                  <span className="text-lg font-semibold">{timeLeft.hours}h</span>
                  <span className="text-sm font-medium opacity-85">{timeLeft.minutes}m</span>
                </motion.div>
              ) : (
                <div className="text-2xl font-extrabold font-heading text-primary-950 flex items-baseline gap-1">
                  <span>{timeLeft.days}d</span>
                  <span className="text-lg font-semibold">{timeLeft.hours}h</span>
                  <span className="text-sm font-medium opacity-85">{timeLeft.minutes}m</span>
                </div>
              )}
            </div>
          ) : (
            <h2 className="text-2xl font-extrabold text-primary-950 font-heading">
              <CountUp value={value} formatter={formatter} />
            </h2>
          )}
        </div>
        <div className={cn(
          'p-2.5 rounded-xl border',
          isCountdown && isUrgent 
            ? 'bg-amber-50/50 border-amber-100 text-amber-500' 
            : 'bg-primary-50/50 border-primary-100/50 text-primary-500'
        )}>
          {icon}
        </div>
      </div>

      <div className="relative z-10 text-[11px] text-gray-500 font-semibold flex items-center gap-1 mt-auto">
        {subtext}
      </div>
    </Card>
  );
};
