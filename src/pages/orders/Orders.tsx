import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  RefreshCw, 
  Sparkles, 
  CheckSquare, 
  ArrowRight,
  ExternalLink,
  Loader2,
  Database,
  Store,
  CheckCircle2
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Table } from '@/components/ui/Table';

interface StoreOrder {
  id: string;
  source: 'Shopify' | 'Amazon' | 'WooCommerce';
  customer: string;
  date: string;
  items: string;
  total: string;
  syncStatus: 'Pending' | 'Synced' | 'Error';
}

const mockStoreOrders: StoreOrder[] = [
  { id: 'SP-98214', source: 'Shopify', customer: 'Emma Watson', date: '2026-07-05', items: '2x Leather Boots (HS-6403)', total: '$149.00', syncStatus: 'Pending' },
  { id: 'AZ-12048', source: 'Amazon', customer: 'David Beckham', date: '2026-07-04', items: '1x Ceramic Watch (HS-9102)', total: '$399.00', syncStatus: 'Pending' },
  { id: 'WC-48901', source: 'WooCommerce', customer: 'Lionel Messi', date: '2026-07-03', items: '3x Running Shoes (HS-6402)', total: '$210.00', syncStatus: 'Synced' },
  { id: 'SP-98211', source: 'Shopify', customer: 'Serena Williams', date: '2026-07-03', items: '1x Tennis Racket (HS-9506)', total: '$180.00', syncStatus: 'Synced' },
];

export const Orders: React.FC = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<StoreOrder[]>(mockStoreOrders);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);

  const handleSync = async () => {
    setIsSyncing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Simulate pulling new orders
    const syncedOrders = orders.map(o => o.syncStatus === 'Pending' ? { ...o, syncStatus: 'Synced' as const } : o);
    setOrders(syncedOrders);
    setIsSyncing(false);
    setSyncSuccess(true);
    setTimeout(() => setSyncSuccess(false), 2000);
  };

  const convertToShipment = (orderId: string) => {
    // Navigate to shipments page and prefill or open modal
    navigate('/dashboard/shipments?create=true');
  };

  const columns = [
    { key: 'id', header: 'Store Order ID', render: (row: StoreOrder) => <span className="font-bold text-primary-950">{row.id}</span> },
    { key: 'source', header: 'Store Source', render: (row: StoreOrder) => (
        <span className="font-semibold text-gray-700 flex items-center gap-1.5">
          <Store className="h-4 w-4 text-primary-500" /> {row.source}
        </span>
      )
    },
    { key: 'customer', header: 'Customer Name', render: (row: StoreOrder) => <span className="text-gray-600 font-semibold">{row.customer}</span> },
    { key: 'date', header: 'Order Date', render: (row: StoreOrder) => <span className="text-gray-500 font-semibold">{row.date}</span> },
    { key: 'items', header: 'SKUs / Items (HS Code)', render: (row: StoreOrder) => <span className="text-gray-700 font-semibold">{row.items}</span> },
    { key: 'total', header: 'Total Value', render: (row: StoreOrder) => <span className="font-extrabold text-primary-950">{row.total}</span> },
    { key: 'syncStatus', header: 'Sync Status', render: (row: StoreOrder) => (
        <Badge variant={row.syncStatus === 'Synced' ? 'success' : 'warning'}>
          {row.syncStatus}
        </Badge>
      )
    },
    { key: 'actions', header: 'Actions', render: (row: StoreOrder) => (
        <div className="flex items-center gap-2">
          {row.syncStatus === 'Synced' ? (
            <span className="text-xs text-gray-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Converted
            </span>
          ) : (
            <Button variant="primary" size="sm" onClick={() => convertToShipment(row.id)} className="text-xs py-1 px-3">
              Ship Now <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      )
    },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">E-Commerce Channels Sync</h1>
          <p className="text-sm text-gray-500 font-medium">Pull orders automatically from your Shopify, WooCommerce, or Amazon seller accounts</p>
        </div>
        <Button variant="primary" size="sm" disabled={isSyncing} onClick={handleSync}>
          {isSyncing ? (
            <>
              <Loader2 className="h-4.5 w-4.5 animate-spin mr-1" /> Syncing Stores...
            </>
          ) : (
            <>
              <RefreshCw className="h-4.5 w-4.5 mr-1" /> Pull Store Orders
            </>
          )}
        </Button>
      </div>

      {syncSuccess && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl text-xs font-semibold flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Store orders synchronized. All pending invoices ready for booking.
        </div>
      )}

      {/* Integration Channels list */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card isHoverable={false} className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-emerald-50 text-emerald-600 flex items-center justify-center rounded-xl font-bold text-sm">
              S
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-primary-950">Shopify Store</h4>
              <p className="text-xs text-gray-400">Connected &bull; Auto sync</p>
            </div>
          </div>
          <Badge variant="success">Active</Badge>
        </Card>

        <Card isHoverable={false} className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-purple-50 text-purple-600 flex items-center justify-center rounded-xl font-bold text-sm">
              W
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-primary-950">WooCommerce</h4>
              <p className="text-xs text-gray-400">Connected &bull; Manual sync</p>
            </div>
          </div>
          <Badge variant="success">Active</Badge>
        </Card>

        <Card isHoverable={false} className="flex items-center justify-between p-4 bg-gray-50/50 border-gray-100">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-gray-100 text-gray-400 flex items-center justify-center rounded-xl font-bold text-sm">
              A
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-gray-400">Amazon Global</h4>
              <p className="text-xs text-gray-400">Disabled</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate('/dashboard/integrations')} className="text-xs py-1 px-3">
            Connect
          </Button>
        </Card>
      </div>

      {/* Orders Grid */}
      <Table columns={columns} data={orders} emptyMessage="No orders found. Connect an integration to pull store data." />
    </div>
  );
};
