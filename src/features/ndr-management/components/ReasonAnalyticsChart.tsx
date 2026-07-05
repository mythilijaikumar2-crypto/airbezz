import React, { useMemo } from 'react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend 
} from 'recharts';
import { Card } from '@/components/ui/Card';
import type { NDRRecord } from '../types/ndr.types';

interface ReasonAnalyticsChartProps {
  data: NDRRecord[];
  isLoading?: boolean;
}

const COLORS = [
  '#2563eb', // primary blue
  '#8b5cf6', // secondary purple
  '#06b6d4', // accent cyan
  '#0d9488', // teal
  '#f59e0b', // amber
];

export const ReasonAnalyticsChart: React.FC<ReasonAnalyticsChartProps> = ({
  data,
  isLoading = false,
}) => {
  // Compute chart data dynamically from active NDRs with static fallbacks for empty state
  const chartData = useMemo(() => {
    if (data.length === 0) {
      return [
        { name: 'Customer not available', value: 40 },
        { name: 'Address incorrect', value: 25 },
        { name: 'Refused to accept', value: 15 },
        { name: 'Pincode unserviceable', value: 10 },
        { name: 'Delivery delayed', value: 10 },
      ];
    }

    const counts: Record<string, number> = {};
    data.forEach((ndr) => {
      counts[ndr.reason] = (counts[ndr.reason] || 0) + 1;
    });

    const total = data.length;
    return Object.entries(counts).map(([name, count]) => ({
      name,
      value: Math.round((count / total) * 100),
    }));
  }, [data]);

  // Custom premium tooltips to match glass panel styles
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-md border border-gray-100 p-3 rounded-xl shadow-premium text-left">
          <p className="text-xs font-bold text-gray-900">{payload[0].name}</p>
          <p className="text-xs font-extrabold text-primary-500 mt-0.5">
            Share: {payload[0].value}%
          </p>
        </div>
      );
    }
    return null;
  };

  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 mt-2 text-[11px] font-semibold text-gray-500">
        {payload.map((entry: any, index: number) => (
          <li key={`item-${index}`} className="flex items-center gap-1.5">
            <span 
              className="h-2.5 w-2.5 rounded-full shrink-0" 
              style={{ backgroundColor: entry.color }} 
            />
            <span>{entry.value} ({chartData[index]?.value || 0}%)</span>
          </li>
        ))}
      </ul>
    );
  };

  if (isLoading) {
    return (
      <Card isHoverable={false} className="h-80 flex flex-col justify-between p-6 animate-pulse bg-white/40 border border-gray-100/50">
        <div className="space-y-2">
          <div className="h-4 bg-gray-200/80 rounded w-1/3" />
          <div className="h-3 bg-gray-200/80 rounded w-1/2" />
        </div>
        <div className="h-36 w-36 rounded-full border-[12px] border-gray-100 mx-auto flex items-center justify-center">
          <div className="h-16 w-16 rounded-full bg-gray-50" />
        </div>
        <div className="h-4 bg-gray-200/80 rounded w-2/3 mx-auto mt-2" />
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
          Failed Reason Analytics
        </h4>
        <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
          Proportion of NDR codes logged by carriers
        </p>
      </div>

      <div className="flex-1 min-h-0 relative flex items-center justify-center mt-2">
        <ResponsiveContainer width="100%" height={160}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={65}
              paddingAngle={4}
              dataKey="value"
              animationBegin={100}
              animationDuration={800}
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[index % COLORS.length]} 
                  className="stroke-white/80 focus:outline-hidden"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Centered overall indicator */}
        <div className="absolute flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Total</span>
          <span className="text-xl font-extrabold text-primary-950 font-heading">
            {data.length}
          </span>
        </div>
      </div>

      {/* Custom chart legend */}
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 mt-2 text-[11px] font-semibold text-gray-500">
        {chartData.map((entry, index) => (
          <li key={`item-${index}`} className="flex items-center gap-1.5">
            <span 
              className="h-2.5 w-2.5 rounded-full shrink-0" 
              style={{ backgroundColor: COLORS[index % COLORS.length] }} 
            />
            <span>{entry.name} ({entry.value}%)</span>
          </li>
        ))}
      </ul>
    </Card>
  );
};
