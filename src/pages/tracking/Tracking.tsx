import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Circle, 
  ArrowRight,
  Info
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/cn';

interface TrackingMilestone {
  title: string;
  location: string;
  time: string;
  status: 'completed' | 'current' | 'upcoming';
  desc: string;
}

const trackingData: Record<string, {
  carrier: string;
  service: string;
  weight: string;
  estDelivery: string;
  status: string;
  origin: string;
  dest: string;
  milestones: TrackingMilestone[];
}> = {
  'SH-98124': {
    carrier: 'DHL Express Worldwide',
    service: 'Priority Air Freight',
    weight: '15.5 KG',
    estDelivery: '2026-07-08',
    status: 'In Transit',
    origin: 'New York, US',
    dest: 'London, UK',
    milestones: [
      { title: 'Departed Facility', location: 'JFK Airport, NY', time: '2026-07-05 10:15 AM', status: 'current', desc: 'Cargo flight DHL-724 departed to London Heathrow.' },
      { title: 'Customs Export Clearance Approved', location: 'New York, US', time: '2026-07-04 04:30 PM', status: 'completed', desc: 'Paperless commercial invoice checked. Export approved.' },
      { title: 'Sorted & Processed', location: 'JFK Sorting Hub, NY', time: '2026-07-04 11:00 AM', status: 'completed', desc: 'Consignment sorted into international air cargo containers.' },
      { title: 'Picked Up', location: 'Brooklyn Facility, NY', time: '2026-07-03 02:00 PM', status: 'completed', desc: 'Picked up from merchant warehouse.' },
    ]
  },
  'SH-98119': {
    carrier: 'FedEx Global Trade',
    service: 'Standard Cargo Line',
    weight: '24.0 KG',
    estDelivery: '2026-07-10',
    status: 'Customs Hold',
    origin: 'Chicago, US',
    dest: 'Berlin, DE',
    milestones: [
      { title: 'Customs Inspection Hold', location: 'Frankfurt Border Post', time: '2026-07-04 09:12 AM', status: 'current', desc: 'Import hold due to missing EIN/tax number mapping in commercial invoice.' },
      { title: 'Arrived at Transit Hub', location: 'Frankfurt Terminal 2', time: '2026-07-03 11:45 PM', status: 'completed', desc: 'Transferred to custom warehousing.' },
      { title: 'Departed Export Gate', location: 'Chicago O\'Hare, US', time: '2026-07-02 02:30 PM', status: 'completed', desc: 'Flight FX-901 departed to Germany.' },
      { title: 'Manifest Registered', location: 'Chicago Hub, US', time: '2026-07-01 09:00 AM', status: 'completed', desc: 'Shipment booking completed.' },
    ]
  }
};

export const Tracking: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState(searchParams.get('track') || 'SH-98124');
  const [activeTrack, setActiveTrack] = useState<string | null>(searchValue);

  const handleTrackSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      setActiveTrack(searchValue.trim());
      setSearchParams({ track: searchValue.trim() });
    }
  };

  const currentShipment = activeTrack ? trackingData[activeTrack] : null;

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">Live Timelines & Tracking</h1>
        <p className="text-sm text-gray-500 font-medium">Verify multi-country shipping nodes, transit histories, and estimated arrival schedules</p>
      </div>

      {/* Tracking search panel */}
      <Card isHoverable={false} className="py-4 px-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <form onSubmit={handleTrackSearch} className="w-full md:w-96 flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-100 rounded-xl">
          <Search className="h-4.5 w-4.5 text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Enter Shipment ID (e.g. SH-98124, SH-98119)"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full text-xs font-semibold text-primary-950 bg-transparent border-0 outline-hidden focus:ring-0 placeholder:text-gray-400"
          />
        </form>
        <span className="text-xs text-gray-400 font-medium hidden md:inline">
          Quick Demo AWBs: <span className="font-bold text-primary-600 cursor-pointer hover:underline" onClick={() => { setSearchValue('SH-98124'); setActiveTrack('SH-98124'); setSearchParams({ track: 'SH-98124' }); }}>SH-98124</span> (In Transit), <span className="font-bold text-primary-600 cursor-pointer hover:underline" onClick={() => { setSearchValue('SH-98119'); setActiveTrack('SH-98119'); setSearchParams({ track: 'SH-98119' }); }}>SH-98119</span> (Customs Hold)
        </span>
      </Card>

      {currentShipment ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Shipment Stats Cards & SVG path map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Card isHoverable={false} className="flex flex-col gap-4">
              <div className="border-b border-gray-50 pb-3 flex justify-between items-center">
                <div>
                  <h3 className="font-heading font-extrabold text-base text-primary-950">{activeTrack}</h3>
                  <p className="text-xs text-gray-400">{currentShipment.carrier} &bull; {currentShipment.service}</p>
                </div>
                <Badge variant={currentShipment.status === 'Customs Hold' ? 'warning' : 'info'}>
                  {currentShipment.status}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-gray-500">
                <div>
                  <span>Cargo Weight</span>
                  <p className="text-sm font-extrabold text-primary-950 mt-1">{currentShipment.weight}</p>
                </div>
                <div>
                  <span>Est. Delivery</span>
                  <p className="text-sm font-extrabold text-primary-950 mt-1">{currentShipment.estDelivery}</p>
                </div>
              </div>

              <div className="h-px bg-gray-100" />

              <div className="flex justify-between items-center text-xs font-bold">
                <div className="text-left">
                  <span className="text-gray-400">Origin Node</span>
                  <p className="text-sm text-primary-950 mt-1">{currentShipment.origin}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400" />
                <div className="text-right">
                  <span className="text-gray-400">Destination</span>
                  <p className="text-sm text-primary-950 mt-1">{currentShipment.dest}</p>
                </div>
              </div>
            </Card>

            {/* Simulated mini path routing */}
            <Card isHoverable={false} className="bg-primary-950 text-white relative overflow-hidden aspect-4/3 flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-radial-to-b from-primary-900/50 to-primary-950 pointer-events-none" />
              <svg viewBox="0 0 400 200" className="w-full h-full opacity-60">
                <path d="M 50 100 Q 200 40, 350 100" stroke="#a3e635" strokeWidth="2" strokeDasharray="4 6" fill="none" />
                <circle cx="50" cy="100" r="5" fill="#a3e635" />
                <circle cx="350" cy="100" r="5" fill="#a3e635" />
                <g>
                  <circle cx="200" cy="70" r="8" fill="#38bdf8" />
                  <path d="M 197 70 L 203 70 M 200 67 L 200 73" stroke="white" strokeWidth="1.5" />
                </g>
              </svg>
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 text-left">
                <p className="text-[10px] font-bold text-gray-300 uppercase">Live Routing Coordinate</p>
                <p className="text-xs font-bold text-white mt-0.5">Altitude: Flight Alt-380 &bull; Heading Northeast</p>
              </div>
            </Card>
          </div>

          {/* Right Column: Timelines milestones stepper */}
          <Card isHoverable={false} className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="font-heading font-bold text-base text-primary-950 border-b border-gray-50 pb-3 flex items-center gap-2">
              <Clock className="h-4.5 w-4.5 text-primary-600" /> Transit Milestones
            </h3>

            <div className="relative pl-6 flex flex-col gap-8">
              {/* Stepper vertical line */}
              <div className="absolute left-[9px] top-2 bottom-2 w-0.5 bg-gray-100" />

              {currentShipment.milestones.map((ms, idx) => (
                <div key={idx} className="relative flex gap-4 text-left">
                  {/* Status Node dot indicator */}
                  <div className="absolute left-[-23px] top-1 bg-white">
                    {ms.status === 'completed' ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : ms.status === 'current' ? (
                      <div className="h-5 w-5 rounded-full bg-primary-100 flex items-center justify-center">
                        <span className="h-2.5 w-2.5 rounded-full bg-primary-600 animate-ping absolute" />
                        <span className="h-2.5 w-2.5 rounded-full bg-primary-600" />
                      </div>
                    ) : (
                      <Circle className="h-5 w-5 text-gray-300 fill-white" />
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h4 className={cn(
                        'text-sm font-bold',
                        ms.status === 'current' ? 'text-primary-900' : 'text-gray-700'
                      )}>
                        {ms.title}
                      </h4>
                      <span className="text-[10px] font-semibold text-gray-400">{ms.time}</span>
                    </div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3" /> {ms.location}
                    </span>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                      {ms.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      ) : (
        <Card isHoverable={false} className="py-16 text-center flex flex-col items-center justify-center">
          <div className="h-14 w-14 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 mb-4">
            <Info className="h-6 w-6" />
          </div>
          <h3 className="font-heading font-extrabold text-lg text-primary-950">No Shipment Selected</h3>
          <p className="text-sm text-gray-400 mt-1 max-w-xs">
            Please query a valid shipment ID above (e.g. SH-98124 or SH-98119) to display timelines.
          </p>
        </Card>
      )}
    </div>
  );
};
