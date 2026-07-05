import React from 'react';
import { Card } from '@/components/ui/Card';
import { 
  FileCode, 
  Terminal, 
  Layers, 
  BookOpen, 
  ArrowRight,
  Download,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const DocumentationTab: React.FC = () => {
  
  const handleDownloadPostman = () => {
    // Mock download trigger
    const collectionData = {
      info: {
        name: "AIRBEEZ Shipping API Collection",
        schema: "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
      },
      item: [
        { name: "Create Shipment", request: { method: "POST", url: "https://api.airbeez.com/v1/shipments" } },
        { name: "Track Shipment", request: { method: "GET", url: "https://api.airbeez.com/v1/track" } }
      ]
    };
    const blob = new Blob([JSON.stringify(collectionData, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'AIRBEEZ_Postman_Collection.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 text-left">
      {/* Title */}
      <div>
        <h3 className="font-heading font-extrabold text-sm text-primary-950">
          Developer Resources & Integration Documentation
        </h3>
        <p className="text-[11px] text-gray-400 font-semibold mt-0.5">
          Read API protocols, download Postman schemas, and inspect official client SDK modules.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Core API Reference */}
        <Card isHoverable={true} className="p-5 border border-white/40 shadow-glass glass-panel flex flex-col justify-between text-left space-y-4">
          <div className="space-y-2">
            <div className="p-2.5 bg-blue-500/10 border border-blue-500/20 text-blue-600 rounded-xl w-10 h-10 flex items-center justify-center shrink-0">
              <BookOpen className="h-5 w-5" />
            </div>
            <h5 className="font-heading font-extrabold text-xs text-primary-950">
              API Reference Guide
            </h5>
            <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">
              Explore endpoints for shipment creation, real-time tracking webhooks, rates quoting, and inventory restocking callbacks.
            </p>
          </div>

          <Button
            size="sm"
            variant="outline"
            className="bg-white border-gray-150 text-gray-700 w-full py-2 rounded-xl text-[10px] font-bold inline-flex items-center justify-center gap-1.5"
            onClick={() => window.open('https://docs.airbeez.com', '_blank')}
          >
            <span>Read Docs</span> <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Card>

        {/* Postman Collection */}
        <Card isHoverable={true} className="p-5 border border-white/40 shadow-glass glass-panel flex flex-col justify-between text-left space-y-4">
          <div className="space-y-2">
            <div className="p-2.5 bg-orange-500/10 border border-orange-500/20 text-orange-600 rounded-xl w-10 h-10 flex items-center justify-center shrink-0">
              <Terminal className="h-5 w-5" />
            </div>
            <h5 className="font-heading font-extrabold text-xs text-primary-950">
              Postman Collection
            </h5>
            <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">
              Download the pre-seeded Postman environment payload collection containing mock templates for prompt integration checks.
            </p>
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={handleDownloadPostman}
            className="bg-white border-gray-150 text-gray-700 w-full py-2 rounded-xl text-[10px] font-bold inline-flex items-center justify-center gap-1.5"
          >
            <Download className="h-3.5 w-3.5" /> <span>Download Schema JSON</span>
          </Button>
        </Card>

        {/* Client SDK Library */}
        <Card isHoverable={true} className="p-5 border border-white/40 shadow-glass glass-panel flex flex-col justify-between text-left space-y-4">
          <div className="space-y-2">
            <div className="p-2.5 bg-purple-500/10 border border-purple-500/20 text-purple-600 rounded-xl w-10 h-10 flex items-center justify-center shrink-0">
              <Layers className="h-5 w-5" />
            </div>
            <h5 className="font-heading font-extrabold text-xs text-primary-950">
              Official SDK Libraries
            </h5>
            <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">
              Accelerate developer integrations with official client-side wrapper libraries for Node.js, Python, PHP, and Ruby.
            </p>
          </div>

          <div className="flex justify-between items-center text-[9px] font-mono text-gray-400 border-t border-gray-100/50 pt-2 font-bold leading-none">
            <span className="bg-gray-50 border border-gray-150 px-1 py-0.5 rounded">npm i @airbeez/sdk</span>
            <span className="bg-gray-50 border border-gray-150 px-1 py-0.5 rounded">pip install airbeez</span>
          </div>
        </Card>

      </div>
    </div>
  );
};
export default DocumentationTab;
