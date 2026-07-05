import React from 'react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip 
} from 'recharts';
import { Card } from '@/components/ui/Card';
import { formatCurrency } from '@/utils/formatCurrency';

interface GSTBreakdownChartProps {
  cgst: number;
  sgst: number;
  igst: number;
  isLoading?: boolean;
}

export const GSTBreakdownChart: React.FC<GSTBreakdownChartProps> = ({
  cgst,
  sgst,
  igst,
  isLoading = false,
}) => {
  const chartData = [
    { name: 'CGST (Central)', value: cgst },
    { name: 'SGST (State)', value: sgst },
    { name: 'IGST (Integrated)', value: igst }
  ].filter(item => item.value > 0);

  // Colors mapping: CGST = Blue, SGST = Cyan, IGST = Purple
  const COLORS = ['#2563eb', '#06b6d4', '#8b5cf6'];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-md border border-gray-105 p-3 rounded-xl shadow-premium text-left">
          <p className="text-[10px] font-bold text-gray-450 uppercase tracking-wider">{payload[0].name}</p>
          <p className="text-xs font-black text-primary-600 mt-0.5">
            {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  const hasData = chartData.length > 0;

  if (isLoading) {
    return (
      <Card isHoverable={false} className="h-80 flex flex-col justify-between p-6 animate-pulse bg-white/40 border border-gray-100/50">
        <div className="space-y-2">
          <div className="h-4 bg-gray-200/80 rounded w-1/3" />
          <div className="h-3 bg-gray-200/80 rounded w-1/2" />
        </div>
        <div className="h-40 w-40 rounded-full border-10 border-gray-200/50 mx-auto mt-4" />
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
          GST Breakdown Audit
        </h4>
        <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
          Distribution of CGST, SGST, and IGST tax payments
        </p>
      </div>

      <div className="flex-1 min-h-0 relative flex items-center justify-center">
        {hasData ? (
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={60}
                paddingAngle={4}
                dataKey="value"
                animationDuration={1000}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-xs text-gray-450 italic">No tax logs recorded for this period</div>
        )}
      </div>

      {/* Legend values */}
      {hasData && (
        <div className="flex justify-around border-t border-gray-100/50 pt-3 text-[10px] font-bold text-gray-600">
          {chartData.map((item, index) => (
            <div key={item.name} className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
              <div className="text-left leading-none">
                <span className="text-gray-400 block text-[8px] uppercase">{item.name.split(' ')[0]}</span>
                <span>{formatCurrency(item.value)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};
