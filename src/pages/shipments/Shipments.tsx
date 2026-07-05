import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  Plus, 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  Truck, 
  Download, 
  Info,
  ChevronRight,
  Sparkles,
  ArrowRight,
  FileCheck
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table } from '@/components/ui/Table';
import { Input } from '@/components/ui/Input';

// Mock list of shipments
const initialShipments = [
  { id: 'SH-98124', date: '2026-07-04', origin: 'New York, US', dest: 'London, UK', carrier: 'DHL Express', mode: 'Air', cost: '$120.50', status: 'In Transit', variant: 'info' },
  { id: 'SH-98119', date: '2026-07-02', origin: 'Chicago, US', dest: 'Berlin, DE', carrier: 'FedEx Global', mode: 'Air', cost: '$189.00', status: 'Customs Hold', variant: 'warning' },
  { id: 'SH-98112', date: '2026-06-30', origin: 'Los Angeles, US', dest: 'Sydney, AU', carrier: 'UPS Trade', mode: 'Air', cost: '$340.20', status: 'Delivered', variant: 'success' },
  { id: 'SH-98108', date: '2026-06-28', origin: 'San Francisco, US', dest: 'Mumbai, IN', carrier: 'DHL Express', mode: 'Air', cost: '$95.00', status: 'Delivered', variant: 'success' },
  { id: 'SH-98101', date: '2026-06-25', origin: 'Seattle, US', dest: 'Rotterdam, NL', carrier: 'DP World', mode: 'Ocean', cost: '$1,120.00', status: 'Manifest Created', variant: 'default' },
];

const shipmentBookingSchema = z.object({
  senderName: z.string().min(2, 'Sender name is required'),
  senderCountry: z.string().min(2, 'Country is required'),
  receiverName: z.string().min(2, 'Receiver name is required'),
  receiverCountry: z.string().min(2, 'Receiver country is required'),
  weightKg: z.number().gt(0, 'Weight must be greater than 0'),
  hsCode: z.string().min(4, 'HS Code must be at least 4 digits'),
});

type BookingSchema = z.infer<typeof shipmentBookingSchema>;

export const Shipments: React.FC = () => {
  const navigate = useNavigate();
  const [shipments, setShipments] = useState(initialShipments);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterText, setFilterText] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<BookingSchema>({
    resolver: zodResolver(shipmentBookingSchema),
  });

  const onSubmit = async (data: BookingSchema) => {
    // Simulate booking API
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    const newId = `SH-${Math.floor(Math.random() * 90000) + 10000}`;
    const newShipment = {
      id: newId,
      date: new Date().toISOString().split('T')[0],
      origin: `New York, US`,
      dest: `${data.receiverName}, ${data.receiverCountry}`,
      carrier: 'DHL Express (AI Suggest)',
      mode: 'Air',
      cost: `$${(Math.random() * 200 + 50).toFixed(2)}`,
      status: 'Manifest Created',
      variant: 'default' as const,
    };

    setShipments([newShipment, ...shipments]);
    setBookingSuccess(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setBookingSuccess(false);
      reset();
    }, 1500);
  };

  const filteredShipments = shipments.filter(s => 
    s.id.toLowerCase().includes(filterText.toLowerCase()) ||
    s.dest.toLowerCase().includes(filterText.toLowerCase()) ||
    s.carrier.toLowerCase().includes(filterText.toLowerCase())
  );

  const columns = [
    { key: 'id', header: 'Shipment ID', render: (row: any) => <span className="font-bold text-primary-950">{row.id}</span> },
    { key: 'date', header: 'Booked Date', render: (row: any) => <span className="text-gray-500 font-semibold">{row.date}</span> },
    { key: 'origin', header: 'Origin', render: (row: any) => <span className="text-gray-600 font-semibold">{row.origin}</span> },
    { key: 'dest', header: 'Destination', render: (row: any) => <span className="text-gray-700 font-semibold">{row.dest}</span> },
    { key: 'carrier', header: 'Carrier/Mode', render: (row: any) => (
        <div className="flex flex-col">
          <span className="font-bold text-primary-950 text-xs">{row.carrier}</span>
          <span className="text-[10px] text-gray-400 font-bold">{row.mode} Freight</span>
        </div>
      )
    },
    { key: 'cost', header: 'Shipping Cost', render: (row: any) => <span className="font-extrabold text-primary-950">{row.cost}</span> },
    { key: 'status', header: 'Compliance / Status', render: (row: any) => <Badge variant={row.variant}>{row.status}</Badge> },
    { key: 'actions', header: 'Actions', render: (row: any) => (
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard/tracking')} className="text-xs px-2.5 py-1 text-primary-600 hover:bg-primary-50">
            Track
          </Button>
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard/documents')} className="text-xs px-2.5 py-1 text-gray-500 hover:bg-gray-100">
            Label
          </Button>
        </div>
      )
    },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">Shipments Ledger</h1>
          <p className="text-sm text-gray-500 font-medium">Create single consignments, track custom declarations, and download labels</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4.5 w-4.5 mr-1" /> New Cargo Shipment
        </Button>
      </div>

      {/* Filter and search bar */}
      <Card isHoverable={false} className="py-4 px-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="w-full sm:w-80 flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-100 rounded-xl">
          <Search className="h-4 w-4 text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Search by ID, destination, or carrier..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            className="w-full text-xs font-semibold text-primary-950 bg-transparent border-0 outline-hidden focus:ring-0 placeholder:text-gray-400"
          />
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs py-2 px-3.5">
            <Filter className="h-4 w-4 mr-1 text-gray-400" /> Advanced Filter
          </Button>
          <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs py-2 px-3.5">
            <Download className="h-4 w-4 mr-1 text-gray-400" /> Export Excel
          </Button>
        </div>
      </Card>

      {/* Shipments Table list */}
      <Table columns={columns} data={filteredShipments} emptyMessage="No active shipments match your search filter." />

      {/* Booking Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-gray-100 shadow-2xl overflow-hidden flex flex-col">
            <div className="h-20 bg-primary-950 text-white flex items-center justify-between px-6 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-accent-500" />
                <h3 className="font-heading font-extrabold text-lg">Create New Shipment</h3>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-white text-sm font-bold bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-6 overflow-y-auto flex-1 flex flex-col gap-5 max-h-[75vh]">
              {bookingSuccess ? (
                <div className="flex flex-col items-center justify-center py-10 text-center gap-3">
                  <FileCheck className="h-14 w-14 text-emerald-500 animate-bounce" />
                  <h4 className="font-heading font-bold text-xl text-primary-950">Shipment Booked Successfully</h4>
                  <p className="text-sm text-gray-500">AWB manifest generated. Auto routing selected carrier.</p>
                </div>
              ) : (
                <>
                  <div className="p-3.5 bg-primary-50/50 border border-primary-100 rounded-xl flex items-start gap-2 text-xs font-semibold text-primary-800">
                    <Sparkles className="h-4 w-4 text-primary-600 shrink-0 mt-0.5" />
                    <p>AI Suggestion: Our routing engine automatically recommends carrier options based on destination codes and declared items.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      {...register('senderName')}
                      label="Sender Corporate Entity"
                      placeholder="AIRBEZZ EXPRESS PRIVATE LIMITED"
                      error={errors.senderName?.message}
                    />
                    <Input
                      {...register('senderCountry')}
                      label="Sender Country Origin"
                      placeholder="United States (US)"
                      error={errors.senderCountry?.message}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      {...register('receiverName')}
                      label="Receiver Corporate Entity"
                      placeholder="London Logistics Co."
                      error={errors.receiverName?.message}
                    />
                    <Input
                      {...register('receiverCountry')}
                      label="Destination Country"
                      placeholder="United Kingdom (UK)"
                      error={errors.receiverCountry?.message}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      {...register('weightKg', { valueAsNumber: true })}
                      label="Gross Packaged Weight (KG)"
                      type="number"
                      placeholder="15.5"
                      error={errors.weightKg?.message}
                    />
                    <Input
                      {...register('hsCode')}
                      label="Customs Harmonized HS-Code"
                      placeholder="8517.13 (Smartphones)"
                      error={errors.hsCode?.message}
                    />
                  </div>

                  <div className="flex gap-4 border-t border-gray-100 pt-5 mt-2 justify-end">
                    <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">
                      Proceed to Book <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
