import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  Calculator, 
  ArrowRight, 
  MapPin, 
  Scale, 
  Plane,
  Ship,
  ShieldCheck,
  Loader2
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';

const rateQuerySchema = z.object({
  originCountry: z.string().min(2, 'Origin country is required'),
  originZip: z.string().min(4, 'Origin ZIP/Postal code is required'),
  destCountry: z.string().min(2, 'Destination country is required'),
  destZip: z.string().min(4, 'Destination ZIP/Postal code is required'),
  weight: z.number().gt(0, 'Weight must be greater than 0'),
  length: z.number().gt(0, 'Length must be greater than 0'),
  width: z.number().gt(0, 'Width must be greater than 0'),
  height: z.number().gt(0, 'Height must be greater than 0'),
  declaredValue: z.number().nonnegative('Value cannot be negative'),
});

type RateQuery = z.infer<typeof rateQuerySchema>;

interface Quote {
  carrier: string;
  type: 'Air' | 'Ocean' | 'Express';
  icon: typeof Plane;
  transitDays: string;
  baseRate: number;
  dutiesAndTaxes: number;
  fuelSurcharge: number;
  totalCost: number;
  badge: string;
  badgeVariant: 'success' | 'info' | 'purple' | 'cyan' | 'default';
  isInsured: boolean;
}

export const Rates: React.FC = () => {
  const [quotes, setQuotes] = useState<Quote[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<RateQuery>({
    defaultValues: {
      originCountry: 'United States',
      originZip: '10001',
      destCountry: 'United Kingdom',
      destZip: 'EC1A 1BB',
      weight: 5.0,
      length: 30,
      width: 20,
      height: 15,
      declaredValue: 250,
    },
    resolver: zodResolver(rateQuerySchema),
  });

  const onSubmit = async (data: RateQuery) => {
    setIsLoading(true);
    // Simulate real shipping aggregation quote API
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const factor = data.weight * 5 + (data.length * data.width * data.height) / 5000;
    const dutyRate = data.declaredValue * 0.08;

    const carrierQuotes: Quote[] = [
      {
        carrier: 'DHL Express Worldwide',
        type: 'Express',
        icon: Plane,
        transitDays: '2 Business Days',
        baseRate: factor * 12,
        dutiesAndTaxes: dutyRate,
        fuelSurcharge: factor * 1.5,
        totalCost: factor * 12 + dutyRate + factor * 1.5,
        badge: 'AI Recommend - Fastest',
        badgeVariant: 'purple',
        isInsured: true,
      },
      {
        carrier: 'FedEx International Priority',
        type: 'Express',
        icon: Plane,
        transitDays: '3 Business Days',
        baseRate: factor * 11,
        dutiesAndTaxes: dutyRate,
        fuelSurcharge: factor * 1.4,
        totalCost: factor * 11 + dutyRate + factor * 1.4,
        badge: 'Reliable Delivery',
        badgeVariant: 'info',
        isInsured: true,
      },
      {
        carrier: 'Airbeez Airway Standard',
        type: 'Air',
        icon: Plane,
        transitDays: '5-7 Business Days',
        baseRate: factor * 8,
        dutiesAndTaxes: dutyRate,
        fuelSurcharge: factor * 0.8,
        totalCost: factor * 8 + dutyRate + factor * 0.8,
        badge: 'Best Value',
        badgeVariant: 'success',
        isInsured: false,
      },
      {
        carrier: 'Ocean FCL (DP World Connection)',
        type: 'Ocean',
        icon: Ship,
        transitDays: '24-28 Days',
        baseRate: Math.max(120, factor * 2),
        dutiesAndTaxes: dutyRate,
        fuelSurcharge: Math.max(15, factor * 0.2),
        totalCost: Math.max(120, factor * 2) + dutyRate + Math.max(15, factor * 0.2),
        badge: 'Cheapest Option',
        badgeVariant: 'cyan',
        isInsured: true,
      },
    ];

    setQuotes(carrierQuotes);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">Rate Calculator & Aggregator</h1>
        <p className="text-sm text-gray-500 font-medium">Compare cross-border shipping quotes, duties, and surcharge breakdowns instantly</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Parameters input form */}
        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-4 flex flex-col gap-4">
          <Card isHoverable={false} className="flex flex-col gap-4">
            <h3 className="font-heading font-bold text-base text-primary-950 flex items-center gap-1.5 border-b border-gray-50 pb-2">
              <MapPin className="h-4.5 w-4.5 text-primary-600" /> Route & Destinations
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <Input
                {...register('originCountry')}
                label="Origin Country"
                error={errors.originCountry?.message}
              />
              <Input
                {...register('originZip')}
                label="Origin ZIP"
                error={errors.originZip?.message}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input
                {...register('destCountry')}
                label="Dest Country"
                error={errors.destCountry?.message}
              />
              <Input
                {...register('destZip')}
                label="Dest ZIP"
                error={errors.destZip?.message}
              />
            </div>
          </Card>

          <Card isHoverable={false} className="flex flex-col gap-4">
            <h3 className="font-heading font-bold text-base text-primary-950 flex items-center gap-1.5 border-b border-gray-50 pb-2">
              <Scale className="h-4.5 w-4.5 text-primary-600" /> Weight & Dimensions
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <Input
                {...register('weight', { valueAsNumber: true })}
                label="Weight (KG)"
                type="number"
                step="any"
                error={errors.weight?.message}
              />
              <Input
                {...register('declaredValue', { valueAsNumber: true })}
                label="Declared Value ($)"
                type="number"
                error={errors.declaredValue?.message}
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Input
                {...register('length', { valueAsNumber: true })}
                label="Length (cm)"
                type="number"
                error={errors.length?.message}
              />
              <Input
                {...register('width', { valueAsNumber: true })}
                label="Width (cm)"
                type="number"
                error={errors.width?.message}
              />
              <Input
                {...register('height', { valueAsNumber: true })}
                label="Height (cm)"
                type="number"
                error={errors.height?.message}
              />
            </div>

            <Button type="submit" isLoading={isLoading} className="w-full mt-2">
              {isLoading ? 'Fetching Carrier Rates...' : 'Calculate Shipping Quotes'}
              {!isLoading && <Calculator className="h-4.5 w-4.5 ml-1" />}
            </Button>
          </Card>
        </form>

        {/* Right Side: Comparison quote result grid */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {isLoading ? (
            <Card isHoverable={false} className="flex flex-col items-center justify-center py-20 text-center gap-3">
              <Loader2 className="h-10 w-10 animate-spin text-primary-600" />
              <h3 className="font-heading font-bold text-lg text-primary-950">Querying Global Carriers...</h3>
              <p className="text-sm text-gray-400">Computing fuel surcharges, multi-border custom tax, and SLA timelines</p>
            </Card>
          ) : quotes ? (
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center bg-emerald-50 border border-emerald-100 p-4 rounded-2xl">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-left">
                    <h4 className="font-bold text-sm text-emerald-950">Duty Pre-Paid Guaranteed</h4>
                    <p className="text-xs text-emerald-800">Quotes include preliminary import taxes based on your HS-Code description.</p>
                  </div>
                </div>
              </div>

              {quotes.map((q, idx) => (
                <Card key={idx} isHoverable={true} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 hover:border-primary-200">
                  <div className="flex items-start gap-4 text-left">
                    <div className="h-12 w-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-primary-600 shrink-0">
                      <q.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-heading font-extrabold text-base text-primary-950">{q.carrier}</h3>
                        <Badge variant={q.badgeVariant}>{q.badge}</Badge>
                      </div>
                      <p className="text-xs text-gray-500 font-semibold mt-1">
                        SLA Transit Window: <span className="text-primary-600 font-bold">{q.transitDays}</span>
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[11px] font-bold text-gray-400">
                        <span>Base Rate: ${q.baseRate.toFixed(2)}</span>
                        <span>Duties & Taxes: ${q.dutiesAndTaxes.toFixed(2)}</span>
                        <span>Fuel Surcharge: ${q.fuelSurcharge.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center md:items-end justify-between md:flex-col gap-3 border-t md:border-t-0 border-gray-100 pt-3 md:pt-0">
                    <div className="text-left md:text-right">
                      <span className="text-[10px] font-bold text-gray-400 uppercase">Estimated Total</span>
                      <h2 className="text-2xl font-extrabold text-primary-950 leading-none mt-1">
                        ${q.totalCost.toFixed(2)}
                      </h2>
                    </div>
                    <Button size="sm" className="shadow-lg shadow-primary-500/10">
                      Book Quote <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card isHoverable={false} className="flex flex-col items-center justify-center py-20 text-center">
              <div className="h-14 w-14 rounded-full bg-primary-50 flex items-center justify-center mb-4 text-primary-600">
                <Calculator className="h-7 w-7" />
              </div>
              <h3 className="font-heading font-extrabold text-lg text-primary-950">Quote Aggregate Console</h3>
              <p className="text-sm text-gray-400 mt-1 max-w-sm">
                Enter your shipping dimensions, weight, and origin/destination ZIP codes on the left panel to fetch quotes.
              </p>
            </Card>
          )}
        </div>

      </div>
    </div>
  );
};
