import React, { useState } from 'react';
import { Cpu, CheckCircle, Store, Zap, Plus, Settings } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface IntegrationChannel {
  name: string;
  type: 'Webshop' | 'Marketplace' | 'ERP';
  desc: string;
  status: 'Connected' | 'Not Connected';
  icon: string;
}

const initialIntegrations: IntegrationChannel[] = [
  { name: 'Shopify Store Connector', type: 'Webshop', desc: 'Sync Shopify products, orders, and automatically sync shipping labels.', status: 'Connected', icon: 'S' },
  { name: 'WooCommerce API Link', type: 'Webshop', desc: 'Connect WordPress webshops to automatically synchronize custom clearance forms.', status: 'Connected', icon: 'W' },
  { name: 'Amazon Global Seller', type: 'Marketplace', desc: 'Pull Amazon FBA order lists and manage multi-region customs declarations.', status: 'Not Connected', icon: 'A' },
  { name: 'Magento 2 Web Services', type: 'Webshop', desc: 'Enterprise Magento connection for high-volume customs declarations.', status: 'Not Connected', icon: 'M' },
  { name: 'eBay Global Selling', type: 'Marketplace', desc: 'Sync eBay international listings with automated duties estimation.', status: 'Not Connected', icon: 'E' },
];

export const Integrations: React.FC = () => {
  const [integrations, setIntegrations] = useState(initialIntegrations);
  const [loadingChannel, setLoadingChannel] = useState<string | null>(null);

  const toggleConnection = async (name: string) => {
    setLoadingChannel(name);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIntegrations(integrations.map(item => 
      item.name === name 
        ? { ...item, status: item.status === 'Connected' ? 'Not Connected' : 'Connected' } 
        : item
    ));
    setLoadingChannel(null);
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">Channel Integrations</h1>
        <p className="text-sm text-gray-500 font-medium">Link your e-commerce channels, ERPs, and API credentials to centralize customs clearance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((item, idx) => (
          <Card key={idx} isHoverable={false} className="flex flex-col justify-between gap-4 p-5">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="h-10 w-10 bg-primary-50 text-primary-600 flex items-center justify-center rounded-xl font-bold text-sm">
                  {item.icon}
                </div>
                <Badge variant={item.status === 'Connected' ? 'success' : 'default'}>
                  {item.status}
                </Badge>
              </div>

              <div>
                <h3 className="font-heading font-extrabold text-base text-primary-950">{item.name}</h3>
                <span className="text-[10px] font-bold text-primary-500 uppercase mt-0.5 inline-block">{item.type}</span>
                <p className="text-xs text-gray-500 leading-relaxed font-semibold mt-2">{item.desc}</p>
              </div>
            </div>

            <div className="flex gap-2 border-t border-gray-50 pt-3.5">
              {item.status === 'Connected' ? (
                <>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    disabled={loadingChannel === item.name}
                    onClick={() => toggleConnection(item.name)}
                    className="flex-1 text-rose-600 hover:bg-rose-50 border-rose-100 hover:border-rose-200"
                  >
                    Disconnect
                  </Button>
                  <Button variant="outline" size="sm" className="px-3">
                    <Settings className="h-4 w-4 text-gray-400" />
                  </Button>
                </>
              ) : (
                <Button 
                  variant="primary" 
                  size="sm" 
                  disabled={loadingChannel === item.name}
                  onClick={() => toggleConnection(item.name)}
                  className="w-full"
                >
                  {loadingChannel === item.name ? 'Connecting...' : 'Connect Integration'}
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
