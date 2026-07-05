import React, { useMemo } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { useGetAPIUsage } from '../services/apiManagementService';
import { Card } from '@/components/ui/Card';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/utils/cn';
import { Activity, ShieldAlert, Cpu } from 'lucide-react';

export const UsageAnalyticsTab: React.FC = () => {
  const { data: usage, isLoading } = useGetAPIUsage();

  const metrics = useMemo(() => {
    if (!usage) return { percent: 0, color: 'bg-emerald-500', text: 'Good' };
    const p = Math.min(100, Math.round((usage.callsCount / usage.planLimit) * 100));

    let color = 'bg-emerald-500';
    let text = 'Safe';
    if (p >= 90) {
      color = 'bg-rose-500';
      text = 'Critical - Nearing Cap';
    } else if (p >= 70) {
      color = 'bg-amber-500';
      text = 'Warning - Moderate Usage';
    }

    return { percent: p, color, text };
  }, [usage]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-md border border-gray-105 p-2.5 rounded-xl shadow-premium text-left">
          <p className="text-[10px] font-bold text-gray-400 uppercase">Calls Audit</p>
          <span className="text-xs font-black text-primary-600 mt-0.5 block">
            {payload[0].value.toLocaleString()} calls
          </span>
        </div>
      );
    }
    return null;
  };

  if (isLoading || !usage) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 h-64 bg-gray-200/50 rounded-3xl" />
          <div className="h-64 bg-gray-200/50 rounded-3xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-left">
      
      {/* Title */}
      <div>
        <h3 className="font-heading font-extrabold text-sm text-primary-950">
          API Integration Traffic Logs
        </h3>
        <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
          Monitor real-time call volume logs, endpoint requests, and plan limits.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Usage Over Time Chart */}
        <Card isHoverable={false} className="lg:col-span-2 p-5 border border-white/40 shadow-glass glass-panel flex flex-col justify-between h-72">
          <span className="text-[10px] font-bold text-gray-450 uppercase tracking-widest block mb-4">API CALLS OVER TIME</span>
          
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={usage.points} margin={{ left: -25, right: 10, top: 5, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="date" 
                  stroke="#94a3b8" 
                  fontSize={9} 
                  fontWeight="bold"
                  tickLine={false} 
                />
                <YAxis 
                  stroke="#94a3b8" 
                  fontSize={9} 
                  fontWeight="bold"
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="calls" 
                  stroke="#2563eb" 
                  strokeWidth={2.5} 
                  dot={{ r: 4, strokeWidth: 1.5, fill: '#fff' }}
                  activeDot={{ r: 6 }} 
                  animationDuration={1200}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Rate limit status card */}
        <Card isHoverable={false} className="p-5 border border-white/40 shadow-glass glass-panel flex flex-col justify-between h-72">
          <div className="space-y-4 text-left">
            <span className="text-[10px] font-bold text-gray-450 uppercase tracking-widest block">RATE LIMIT USAGE</span>

            <div className="space-y-1">
              <div className="flex justify-between items-baseline">
                <span className="text-2xl font-heading font-black text-gray-900">
                  {usage.callsCount.toLocaleString()}
                </span>
                <span className="text-xs text-gray-400 font-bold">
                  / {usage.planLimit.toLocaleString()} monthly calls
                </span>
              </div>
              <span className="text-[9px] font-bold text-gray-400 block uppercase">
                Plan cycle resets in 25 days
              </span>
            </div>

            {/* Shifting progress bar with proper aria parameters */}
            <div className="space-y-1">
              <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                <div 
                  className={cn('h-full transition-all duration-500 rounded-full', metrics.color)}
                  style={{ width: `${metrics.percent}%` }}
                  role="progressbar"
                  aria-valuenow={usage.callsCount}
                  aria-valuemin={0}
                  aria-valuemax={usage.planLimit}
                  aria-label="API Monthly Call Volume Rate Limit"
                />
              </div>
              <div className="flex justify-between text-[8px] font-bold text-gray-450 uppercase tracking-widest mt-1.5">
                <span>{metrics.percent}% consumption</span>
                <span className={cn(
                  metrics.percent >= 90 ? 'text-rose-600' : metrics.percent >= 70 ? 'text-amber-600' : 'text-emerald-600'
                )}>{metrics.text}</span>
              </div>
            </div>
          </div>

          {/* Action note for nearing caps */}
          {metrics.percent >= 70 ? (
            <div className="p-2.5 bg-amber-500/5 border border-amber-500/10 text-amber-800 rounded-xl text-[10px] flex gap-2 leading-relaxed">
              <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
              <span>Consuming API limits quickly. Consider upgrading to the Enterprise Tier to prevent endpoint rate blocks.</span>
            </div>
          ) : (
            <div className="p-2.5 bg-emerald-500/5 border border-emerald-500/10 text-emerald-800 rounded-xl text-[10px] flex gap-2 leading-relaxed">
              <Activity className="h-4 w-4 text-emerald-500 shrink-0 animate-pulse" />
              <span>Standard Tier API quota is active. Endpoints are running at 100% capacity.</span>
            </div>
          )}
        </Card>
      </div>

      {/* Endpoint distributions list */}
      <Card isHoverable={false} className="p-5 border border-white/40 shadow-glass glass-panel text-left space-y-4">
        <div>
          <span className="text-[10px] font-bold text-gray-450 uppercase tracking-widest block">ENDPOINT TRAFFIC SHARE</span>
          <p className="text-[10px] text-gray-400 font-semibold mt-0.5">Detailed hits volume mapping across system endpoints.</p>
        </div>

        <div className="space-y-3.5">
          {usage.breakdown.map((item) => {
            const sharePercent = Math.round((item.calls / usage.callsCount) * 100);
            return (
              <div key={item.endpoint} className="space-y-1 text-xs">
                <div className="flex justify-between font-bold text-gray-700">
                  <div className="flex items-center gap-1.5 font-mono text-[10px]">
                    <Cpu className="h-3.5 w-3.5 text-primary-500" />
                    <span>{item.endpoint}</span>
                  </div>
                  <span>{item.calls.toLocaleString()} hits ({sharePercent}%)</span>
                </div>
                <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary-500 h-full rounded-full" style={{ width: `${sharePercent}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

    </div>
  );
};
export default UsageAnalyticsTab;
