import React, { useState } from 'react';
import { Settings as SettingsIcon, Shield, Key, Eye, EyeOff, Check, Cpu } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';

export const Settings: React.FC = () => {
  const [apiKey, setApiKey] = useState('abz_live_7289124hjasd89124');
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);

  // SLA preferences
  const [prefFastest, setPrefFastest] = useState(true);
  const [prefCheapest, setPrefCheapest] = useState(false);

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleRegenKey = () => {
    const newKey = `abz_live_${Math.floor(Math.random() * 9000000000000000000).toString(16)}`;
    setApiKey(newKey);
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">System Settings</h1>
        <p className="text-sm text-gray-500 font-medium">Configure carrier SLAs, webhook events, and manage API integrations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: Carrier SLAs */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <Card isHoverable={false} className="flex flex-col gap-5">
            <h3 className="font-heading font-extrabold text-base text-primary-950 border-b border-gray-50 pb-3 flex items-center gap-1.5">
              <Shield className="h-5 w-5 text-primary-600" /> AI Carrier SLA Routing Preferences
            </h3>

            <div className="flex flex-col gap-4">
              <label className="flex items-start gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefFastest}
                  onChange={(e) => {
                    setPrefFastest(e.target.checked);
                    if (e.target.checked) setPrefCheapest(false);
                  }}
                  className="rounded-sm border-gray-300 text-primary-600 focus:ring-primary-500 mt-1"
                />
                <div>
                  <h4 className="font-bold text-xs text-primary-950">Prioritize SLA Speed (Fastest Courier)</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">Automatically pre-select express air freight combinations even if rates are higher.</p>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefCheapest}
                  onChange={(e) => {
                    setPrefCheapest(e.target.checked);
                    if (e.target.checked) setPrefFastest(false);
                  }}
                  className="rounded-sm border-gray-300 text-primary-600 focus:ring-primary-500 mt-1"
                />
                <div>
                  <h4 className="font-bold text-xs text-primary-950">Prioritize Cost-Efficiency (Cheapest Quote)</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">Select the lowest price quote, including ocean freight and standard postal aggregators.</p>
                </div>
              </label>
            </div>
          </Card>
        </div>

        {/* Right column: API Key credentials manager */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Card isHoverable={false} className="flex flex-col gap-4">
            <h3 className="font-heading font-bold text-base text-primary-950 border-b border-gray-50 pb-2 flex items-center gap-1.5">
              <Key className="h-4.5 w-4.5 text-primary-600" /> Merchant API Keys
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed font-semibold">
              Authenticate custom API requests or link external warehouses to Airbeez nodes using your private live tokens.
            </p>

            <div className="relative flex items-center mt-2">
              <input
                type={showKey ? 'text' : 'password'}
                readOnly
                value={apiKey}
                className="w-full font-mono text-xs px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-hidden select-all"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-12 p-1.5 text-gray-400 hover:text-primary-600 outline-hidden"
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
              <button
                onClick={handleCopyKey}
                className="absolute right-3.5 p-1.5 text-gray-400 hover:text-primary-600 outline-hidden"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Key className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex gap-3 border-t border-gray-50 pt-4 mt-2">
              <Button variant="outline" size="sm" onClick={handleRegenKey} className="w-full text-xs">
                Roll Secret Token
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
