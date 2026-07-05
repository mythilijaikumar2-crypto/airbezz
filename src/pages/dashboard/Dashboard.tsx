import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { 
  Send, 
  AlertTriangle, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle,
  FileWarning,
  ArrowRight
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

// Mock data representing realistic logistics analytics
const volumeHistory = [
  { month: 'Jan', air: 120, ocean: 400, ground: 230 },
  { month: 'Feb', air: 150, ocean: 420, ground: 260 },
  { month: 'Mar', air: 180, ocean: 510, ground: 300 },
  { month: 'Apr', air: 220, ocean: 480, ground: 350 },
  { month: 'May', air: 260, ocean: 600, ground: 420 },
  { month: 'Jun', air: 310, ocean: 720, ground: 490 },
];

const carrierShare = [
  { name: 'DHL Express', value: 45, color: '#2563eb' },
  { name: 'FedEx Global', value: 25, color: '#8b5cf6' },
  { name: 'UPS Trade', value: 18, color: '#06b6d4' },
  { name: 'Other lanes', value: 12, color: '#9ca3af' },
];

const recentShipments = [
  { id: 'SH-98124', dest: 'London, UK', carrier: 'DHL Express', cost: '$120.50', status: 'In Transit', variant: 'info' },
  { id: 'SH-98119', dest: 'Berlin, DE', carrier: 'FedEx Global', cost: '$189.00', status: 'Customs Hold', variant: 'warning' },
  { id: 'SH-98112', dest: 'Sydney, AU', carrier: 'UPS Trade', cost: '$340.20', status: 'Delivered', variant: 'success' },
  { id: 'SH-98108', dest: 'Mumbai, IN', carrier: 'DHL Express', cost: '$95.00', status: 'Delivered', variant: 'success' },
  { id: 'SH-98101', dest: 'New York, US', carrier: 'DP World', cost: '$1,120.00', status: 'Manifest Created', variant: 'default' },
];

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Upper header action banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">Logistics Overview</h1>
          <p className="text-sm text-gray-500 font-medium">Real-time container transits, custom compliance alerts, and carrier performances</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={() => navigate('/dashboard/rates')}>
            Rate Calculator
          </Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/dashboard/shipments')}>
            Create Shipment <Send className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>

      {/* Critical compliance notifications */}
      <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-2xl flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
        <div className="flex-1 text-left">
          <h4 className="font-bold text-sm text-amber-950">Action required: Custom documentation missing (1)</h4>
          <p className="text-xs text-amber-800/90 mt-0.5">
            Shipment <span className="font-bold">SH-98119</span> to Berlin is currently on hold. Please upload a commercial invoice and HS-Code mapping to resolve custom inspection.
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard/documents')} className="text-amber-800 hover:bg-amber-100/50 shrink-0 self-center">
          Upload Documents
        </Button>
      </div>

      {/* Metrics Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card isHoverable={false} className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase">Active Bookings</span>
            <h3 className="text-2xl font-extrabold text-primary-950 mt-1">42</h3>
            <span className="text-xs text-emerald-600 font-bold flex items-center gap-1 mt-1">
              +12.4% <span className="text-gray-400 font-medium">vs last month</span>
            </span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
            <Send className="h-5 w-5" />
          </div>
        </Card>

        <Card isHoverable={false} className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase">Custom Border Holds</span>
            <h3 className="text-2xl font-extrabold text-primary-950 mt-1">1</h3>
            <span className="text-xs text-rose-600 font-bold flex items-center gap-1 mt-1">
              Requires attention
            </span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600">
            <FileWarning className="h-5 w-5" />
          </div>
        </Card>

        <Card isHoverable={false} className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase">Spend This Month</span>
            <h3 className="text-2xl font-extrabold text-primary-950 mt-1">$4,124.50</h3>
            <span className="text-xs text-emerald-600 font-bold flex items-center gap-1 mt-1">
              Optimized by 8.4%
            </span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-600">
            <DollarSign className="h-5 w-5" />
          </div>
        </Card>

        <Card isHoverable={false} className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase">Average SLA Delivery</span>
            <h3 className="text-2xl font-extrabold text-primary-950 mt-1">99.2%</h3>
            <span className="text-xs text-emerald-600 font-bold flex items-center gap-1 mt-1">
              Fastest carrier: DHL
            </span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <CheckCircle className="h-5 w-5" />
          </div>
        </Card>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Chart: Stacked Bar Chart of Shipping Volume */}
        <Card isHoverable={false} className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-heading font-bold text-lg text-primary-950">Shipping Volume Trends</h3>
              <p className="text-xs text-gray-400">Monthly breakdown by shipping mode (freight packages)</p>
            </div>
            <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-lg">Last 6 Months</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volumeHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                <XAxis dataKey="month" stroke="#9ca3af" fontSize={11} tickLine={false} />
                <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} />
                <Tooltip />
                <Bar dataKey="air" name="Air Freight" stackId="a" fill="#8b5cf6" radius={[0, 0, 0, 0]} />
                <Bar dataKey="ocean" name="Ocean Freight" stackId="a" fill="#06b6d4" radius={[0, 0, 0, 0]} />
                <Bar dataKey="ground" name="Express Cargo" stackId="a" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Right Chart: Carrier Share Pie Chart */}
        <Card isHoverable={false} className="lg:col-span-4 flex flex-col gap-4">
          <div>
            <h3 className="font-heading font-bold text-lg text-primary-950">Carrier Distribution</h3>
            <p className="text-xs text-gray-400">Share of shipments bookable via quotes</p>
          </div>
          <div className="h-56 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={carrierShare}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {carrierShare.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-2">
            {carrierShare.map((entry) => (
              <div key={entry.name} className="flex items-center justify-between text-xs font-semibold text-gray-500">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span>{entry.name}</span>
                </div>
                <span className="text-primary-950">{entry.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Shipments List Widget */}
      <Card isHoverable={false} className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-bold text-lg text-primary-950">Active Shipping Operations</h3>
            <p className="text-xs text-gray-400">Latest active tracking AWBs in transit</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate('/dashboard/shipments')}>
            View All Shipments <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase">Shipment ID</th>
                <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase">Destination</th>
                <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase">Carrier</th>
                <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase">Cost</th>
                <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/50">
              {recentShipments.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3.5 font-bold text-primary-950">{s.id}</td>
                  <td className="px-4 py-3.5 font-semibold text-gray-700">{s.dest}</td>
                  <td className="px-4 py-3.5 text-gray-500 font-semibold">{s.carrier}</td>
                  <td className="px-4 py-3.5 text-gray-700 font-extrabold">{s.cost}</td>
                  <td className="px-4 py-3.5">
                    <Badge variant={s.variant as any}>{s.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
