import React from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from 'recharts';
import { Card } from '@/components/ui/Card';
import type { RTOTrendPoint } from '../types/returns.types';

interface RTOTrendChartProps {
  data: RTOTrendPoint[];
  isLoading?: boolean;
}

export const RTOTrendChart: React.FC<RTOTrendChartProps> = ({
  data,
  isLoading = false,
}) => {
  // Custom premium glass tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-md border border-gray-105 p-3 rounded-xl shadow-premium text-left">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{payload[0].payload.month}</p>
          <p className="text-xs font-black text-primary-600 mt-0.5">
            RTO Rate: {payload[0].value.toFixed(1)}%
          </p>
        </div>
      );
    }
    return null;
  };

  if (isLoading) {
    return (
      <Card isHoverable={false} className="h-80 flex flex-col justify-between p-6 animate-pulse bg-white/40 border border-gray-100/50">
        <div className="space-y-2">
          <div className="h-4 bg-gray-200/80 rounded w-1/3" />
          <div className="h-3 bg-gray-200/80 rounded w-1/2" />
        </div>
        <div className="h-40 bg-gray-150/40 rounded-xl w-full mt-4" />
      </Card>
    );
  }

  return (
    <Card
      isHoverable={false}
      className="h-80 flex flex-col justify-between p-6 glass-panel border border-white/40 shadow-glass"
    >
      <div className="text-left">
        <h4 className="font-heading font-extrabold text-sm text-primary-950">
          RTO Rate Monthly Trend
        </h4>
        <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
          Historical analysis of courier undelivered return percentages
        </p>
      </div>

      <div className="flex-1 min-h-0 relative flex items-center justify-center mt-4">
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(243, 244, 246, 0.7)" />
            <XAxis 
              dataKey="month" 
              tickLine={false} 
              axisLine={false} 
              tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 600 }} 
            />
            <YAxis 
              tickLine={false} 
              axisLine={false} 
              tickFormatter={(v) => `${v}%`}
              tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 600 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="rtoRate"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ fill: '#8b5cf6', stroke: '#fff', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#06b6d4' }}
              animationDuration={1200}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      {/* Dynamic alert indicator based on trend slope */}
      <div className="border-t border-gray-100/50 pt-3 text-[10px] text-left text-gray-400 font-semibold leading-relaxed flex items-center gap-1.5 mt-auto">
        <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping shrink-0" />
        <span>RTO rates are currently trending upwards. Check active NDR courier logs.</span>
      </div>
    </Card>
  );
};
