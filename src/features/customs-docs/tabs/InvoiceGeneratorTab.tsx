import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  Plus, 
  Trash2, 
  FileText, 
  Download, 
  Check, 
  Loader2, 
  Building,
  User,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { InvoicePreview } from '../components/InvoicePreview';
import type { CommercialInvoiceData } from '../types/customs.types';

// Zod Validation Schema
const invoiceSchema = z.object({
  shipperName: z.string().min(1, 'Shipper Name is required'),
  shipperAddress: z.string().min(1, 'Shipper Address is required'),
  shipperCountry: z.string().min(2, 'Country code is required'),
  shipperPhone: z.string().min(1, 'Shipper Phone is required'),
  shipperIEC: z.string().min(1, 'IEC Code is required'),
  
  consigneeName: z.string().min(1, 'Consignee Name is required'),
  consigneeAddress: z.string().min(1, 'Consignee Address is required'),
  consigneeCountry: z.string().min(1, 'Destination country is required'),
  consigneePhone: z.string().min(1, 'Consignee Phone is required'),
  consigneeEmail: z.string().email('Invalid email address'),
  
  currency: z.string().default('USD'),
  incoterms: z.enum(['FOB', 'CIF', 'DDP']),
  reasonForExport: z.enum(['Sale', 'Gift', 'Sample', 'Return']),
  
  lineItems: z.array(z.object({
    description: z.string().min(1, 'Description is required'),
    hsCode: z.string().min(6, 'HS Code must be at least 6 digits'),
    quantity: z.number().min(1, 'Quantity must be >= 1'),
    unitValue: z.number().min(0.01, 'Unit value must be > 0'),
    totalValue: z.number().optional(),
    weight: z.number().min(0.01, 'Weight must be > 0'),
  })).min(1, 'You must declare at least one line item.'),
  invoiceNumber: z.string().optional(),
  date: z.string().optional(),
});

const defaultShipper = {
  shipperName: 'AIRBEEZ Global Logistics Ltd',
  shipperAddress: 'Building 4B, Special Economic Zone, Sector 20, Mumbai',
  shipperCountry: 'IN',
  shipperPhone: '+91 22 5555 0192',
  shipperIEC: 'IEC892094191',
};

type InvoiceFormValues = z.infer<typeof invoiceSchema>;

export const InvoiceGeneratorTab: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Initialize Form
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<InvoiceFormValues>({
    resolver: zodResolver(invoiceSchema) as any,
    defaultValues: {
      ...defaultShipper,
      consigneeName: '',
      consigneeAddress: '',
      consigneeCountry: '',
      consigneePhone: '',
      consigneeEmail: '',
      currency: 'USD',
      incoterms: 'DDP',
      reasonForExport: 'Sale',
      lineItems: [
        { description: '', hsCode: '', quantity: 1, unitValue: 10, weight: 0.5 }
      ],
      invoiceNumber: `CI-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString().split('T')[0],
    }
  });

  // Dynamic Array for Products
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'lineItems',
  });

  // Watch form fields to trigger live preview
  const watchedData = watch();

  const onSubmit = (formData: any) => {
    setIsGenerating(true);
    setIsSuccess(false);

    // Simulate PDF compile lag
    setTimeout(() => {
      setIsGenerating(false);
      setIsSuccess(true);

      // Trigger actual text document backup download
      triggerPDFDownload(formData);

      // Reset success check after a while
      setTimeout(() => setIsSuccess(false), 2000);
    }, 1200);
  };

  const triggerPDFDownload = (invoiceData: CommercialInvoiceData) => {
    const totalVal = invoiceData.lineItems.reduce((sum, item) => sum + (item.quantity * item.unitValue), 0);
    const totalWt = invoiceData.lineItems.reduce((sum, item) => sum + item.weight, 0);

    const docContent = `==================================================
          COMMERCIAL EXPORT INVOICE - ${invoiceData.invoiceNumber}
==================================================
Date: ${invoiceData.date}
Reason for Export: ${invoiceData.reasonForExport}
Incoterms Agreement: ${invoiceData.incoterms}
Declared Currency: ${invoiceData.currency}

SHIPPER (EXPORTER):
--------------------------------------------------
Company: ${invoiceData.shipperName}
Address: ${invoiceData.shipperAddress}
Country: ${invoiceData.shipperCountry}
Phone: ${invoiceData.shipperPhone}
IEC Code: ${invoiceData.shipperIEC}

CONSIGNEE (IMPORTER):
--------------------------------------------------
Name: ${invoiceData.consigneeName}
Address: ${invoiceData.consigneeAddress}
Country: ${invoiceData.consigneeCountry}
Phone: ${invoiceData.consigneePhone}
Email: ${invoiceData.consigneeEmail}

LINE ITEMS BREAKDOWN:
--------------------------------------------------
${invoiceData.lineItems.map((item, index) => `${index + 1}. ${item.description}
   HS Tariff: ${item.hsCode}
   Qty: ${item.quantity} units | Unit Weight: ${item.weight} kg
   Unit value: ${invoiceData.currency === 'INR' ? '₹' : '$'}${item.unitValue.toFixed(2)}
   Line Total: ${invoiceData.currency === 'INR' ? '₹' : '$'}${(item.quantity * item.unitValue).toFixed(2)}`).join('\n\n')}
--------------------------------------------------

GRAND TOTALS:
--------------------------------------------------
Total Shipment Weight: ${totalWt.toFixed(2)} kg
Grand Declared Value: ${invoiceData.currency === 'INR' ? '₹' : '$'}${totalVal.toLocaleString('en-US', { minimumFractionDigits: 2 })}

==================================================
Generated via AIRBEEZ Customs Compliance Center
==================================================`;

    const blob = new Blob([docContent], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Commercial_Invoice_${invoiceData.invoiceNumber}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start text-left">
      {/* Invoice Form (Left) */}
      <div className="space-y-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 p-5 glass-panel border border-white/40 shadow-glass rounded-3xl">
          
          {/* Exporter Section Header */}
          <div className="flex items-center gap-2 pb-2 border-b border-gray-100/50">
            <Building className="h-4.5 w-4.5 text-primary-500" />
            <h4 className="font-heading font-extrabold text-sm text-primary-950">1. Exporter Info (Shipper)</h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Shipper Name" {...register('shipperName')} error={errors.shipperName?.message} />
            <Input label="IEC Code" {...register('shipperIEC')} error={errors.shipperIEC?.message} />
            <div className="sm:col-span-2">
              <Input label="Shipper Address" {...register('shipperAddress')} error={errors.shipperAddress?.message} />
            </div>
            <Input label="Country Code" {...register('shipperCountry')} error={errors.shipperCountry?.message} />
            <Input label="Shipper Phone" {...register('shipperPhone')} error={errors.shipperPhone?.message} />
          </div>

          {/* Consignee Section Header */}
          <div className="flex items-center gap-2 pb-2 border-b border-gray-100/50 pt-2">
            <User className="h-4.5 w-4.5 text-primary-500" />
            <h4 className="font-heading font-extrabold text-sm text-primary-950">2. Importer Info (Consignee)</h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Consignee Name" {...register('consigneeName')} error={errors.consigneeName?.message} />
            <Input label="Destination Country" {...register('consigneeCountry')} error={errors.consigneeCountry?.message} />
            <div className="sm:col-span-2">
              <Input label="Consignee Address" {...register('consigneeAddress')} error={errors.consigneeAddress?.message} />
            </div>
            <Input label="Consignee Phone" {...register('consigneePhone')} error={errors.consigneePhone?.message} />
            <Input label="Consignee Email" {...register('consigneeEmail')} error={errors.consigneeEmail?.message} />
          </div>

          {/* Incoterms & Reason Header */}
          <div className="flex items-center gap-2 pb-2 border-b border-gray-100/50 pt-2">
            <FileText className="h-4.5 w-4.5 text-primary-500" />
            <h4 className="font-heading font-extrabold text-sm text-primary-950">3. Customs Agreement Parameters</h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1 text-left">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Incoterms</label>
              <select
                {...register('incoterms')}
                className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-gray-700 shadow-xs focus:ring-1 focus:ring-primary-500 focus:outline-hidden cursor-pointer"
              >
                <option value="DDP">DDP (Duty Paid)</option>
                <option value="CIF">CIF (Cost, Ins, Freight)</option>
                <option value="FOB">FOB (Free On Board)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1 text-left">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Export Reason</label>
              <select
                {...register('reasonForExport')}
                className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-gray-700 shadow-xs focus:ring-1 focus:ring-primary-500 focus:outline-hidden cursor-pointer"
              >
                <option value="Sale">Commercial Sale</option>
                <option value="Gift">Gift</option>
                <option value="Sample">Product Sample</option>
                <option value="Return">Commercial Return</option>
              </select>
            </div>

            <div className="flex flex-col gap-1 text-left">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Currency</label>
              <select
                {...register('currency')}
                className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-gray-700 shadow-xs focus:ring-1 focus:ring-primary-500 focus:outline-hidden cursor-pointer"
              >
                <option value="USD">USD ($)</option>
                <option value="INR">INR (₹)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
          </div>

          {/* Dynamic line items array */}
          <div className="space-y-4 pt-2">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100/50">
              <h4 className="font-heading font-extrabold text-sm text-primary-950">4. Declared Line Items</h4>
              <button
                type="button"
                onClick={() => append({ description: '', hsCode: '', quantity: 1, unitValue: 0, weight: 0.1 })}
                className="text-xs font-bold text-primary-600 hover:text-primary-700 flex items-center gap-0.5 cursor-pointer outline-hidden"
              >
                <Plus className="h-4 w-4" /> Add Item
              </button>
            </div>

            {errors.lineItems && (
              <div className="p-2.5 bg-rose-50 text-rose-700 border border-rose-100 rounded-xl text-xs font-semibold flex items-center gap-1.5">
                <AlertCircle className="h-4 w-4" />
                <span>{(errors.lineItems as any).message}</span>
              </div>
            )}

            <div className="space-y-4" aria-live="polite">
              {fields.map((field, index) => {
                const lineItemErrors = (errors.lineItems as any)?.[index];
                return (
                  <div key={field.id} className="p-4 border border-gray-100 rounded-2xl bg-gray-50/30 flex flex-col gap-3 relative">
                    {fields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        className="absolute top-3 right-3 text-gray-400 hover:text-rose-600 transition-colors cursor-pointer outline-hidden"
                        aria-label={`Remove product row ${index + 1}`}
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    )}

                    <span className="text-[10px] font-extrabold text-gray-400 uppercase">Product #{index + 1}</span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <Input 
                        label="Item Description" 
                        placeholder="e.g. Cotton Blue T-Shirt"
                        {...register(`lineItems.${index}.description` as const)} 
                        error={lineItemErrors?.description?.message}
                      />
                      <Input 
                        label="HS Code" 
                        placeholder="e.g. 6109.10.00"
                        {...register(`lineItems.${index}.hsCode` as const)} 
                        error={lineItemErrors?.hsCode?.message}
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <Input 
                        label="Quantity" 
                        type="number"
                        {...register(`lineItems.${index}.quantity` as const, { valueAsNumber: true })} 
                        error={lineItemErrors?.quantity?.message}
                      />
                      <Input 
                        label="Unit Value" 
                        type="number"
                        step="0.01"
                        {...register(`lineItems.${index}.unitValue` as const, { valueAsNumber: true })} 
                        error={lineItemErrors?.unitValue?.message}
                      />
                      <Input 
                        label="Weight (kg)" 
                        type="number"
                        step="0.01"
                        {...register(`lineItems.${index}.weight` as const, { valueAsNumber: true })} 
                        error={lineItemErrors?.weight?.message}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Submit Action */}
          <Button
            type="submit"
            disabled={isGenerating}
            className="w-full py-3.5 rounded-2xl font-bold flex items-center justify-center gap-1.5 shadow-md shadow-primary-500/10 mt-6"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4.5 w-4.5 animate-spin" /> Compiling Document...
              </>
            ) : isSuccess ? (
              <>
                <Check className="h-4.5 w-4.5 text-emerald-300" /> Invoice Compiled!
              </>
            ) : (
              <>
                <Download className="h-4.5 w-4.5" /> Generate Export Document
              </>
            )}
          </Button>

        </form>
      </div>

      {/* Live Preview Panel (Right / Bottom) */}
      <div className="lg:sticky lg:top-24 space-y-4">
        <div className="flex items-center gap-1.5 text-left px-1">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Live Compilation Monitor</span>
        </div>
        <InvoicePreview data={watchedData} />
      </div>
    </div>
  );
};
