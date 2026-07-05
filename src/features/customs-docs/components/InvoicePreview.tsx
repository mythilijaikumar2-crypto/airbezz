import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Award, Building, User } from 'lucide-react';
import type { CommercialInvoiceData } from '../types/customs.types';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/utils/cn';

interface InvoicePreviewProps {
  data: Partial<CommercialInvoiceData>;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ data }) => {
  const [flashShipper, setFlashShipper] = useState(false);
  const [flashConsignee, setFlashConsignee] = useState(false);
  const [flashDetails, setFlashDetails] = useState(false);
  const [flashItems, setFlashItems] = useState(false);

  // Keep references to detect changes
  const prevShipperRef = useRef('');
  const prevConsigneeRef = useRef('');
  const prevIncotermsRef = useRef('');
  const prevItemsLengthRef = useRef(0);
  const prevItemsSumRef = useRef(0);

  // Calculate totals
  const totalValue = data.lineItems?.reduce((sum, item) => sum + (Number(item.quantity) * Number(item.unitValue) || 0), 0) || 0;
  const totalWeight = data.lineItems?.reduce((sum, item) => sum + (Number(item.weight) || 0), 0) || 0;

  // Flash highlight triggers on state changes
  useEffect(() => {
    const currentShipper = `${data.shipperName || ''}-${data.shipperAddress || ''}-${data.shipperIEC || ''}`;
    if (prevShipperRef.current && prevShipperRef.current !== currentShipper) {
      setFlashShipper(true);
      const timer = setTimeout(() => setFlashShipper(false), 500);
      return () => clearTimeout(timer);
    }
    prevShipperRef.current = currentShipper;
  }, [data.shipperName, data.shipperAddress, data.shipperIEC]);

  useEffect(() => {
    const currentConsignee = `${data.consigneeName || ''}-${data.consigneeAddress || ''}-${data.consigneeCountry || ''}`;
    if (prevConsigneeRef.current && prevConsigneeRef.current !== currentConsignee) {
      setFlashConsignee(true);
      const timer = setTimeout(() => setFlashConsignee(false), 500);
      return () => clearTimeout(timer);
    }
    prevConsigneeRef.current = currentConsignee;
  }, [data.consigneeName, data.consigneeAddress, data.consigneeCountry]);

  useEffect(() => {
    const currentDetails = `${data.incoterms || ''}-${data.reasonForExport || ''}-${data.currency || ''}`;
    if (prevIncotermsRef.current && prevIncotermsRef.current !== currentDetails) {
      setFlashDetails(true);
      const timer = setTimeout(() => setFlashDetails(false), 500);
      return () => clearTimeout(timer);
    }
    prevIncotermsRef.current = currentDetails;
  }, [data.incoterms, data.reasonForExport, data.currency]);

  useEffect(() => {
    const itemsLength = data.lineItems?.length || 0;
    const itemsSum = data.lineItems?.reduce((acc, it) => acc + (it.quantity * it.unitValue || 0), 0) || 0;
    
    if (
      (prevItemsLengthRef.current > 0 && prevItemsLengthRef.current !== itemsLength) ||
      (prevItemsSumRef.current > 0 && prevItemsSumRef.current !== itemsSum)
    ) {
      setFlashItems(true);
      const timer = setTimeout(() => setFlashItems(false), 500);
      return () => clearTimeout(timer);
    }
    prevItemsLengthRef.current = itemsLength;
    prevItemsSumRef.current = itemsSum;
  }, [data.lineItems]);

  const hasShipper = !!data.shipperName;
  const hasConsignee = !!data.consigneeName;
  const hasItems = data.lineItems && data.lineItems.length > 0;
  const isFilled = hasShipper && hasConsignee && hasItems;

  return (
    <div className="w-full relative bg-white border border-gray-100 rounded-3xl shadow-glass overflow-hidden min-h-[500px] flex flex-col justify-between text-left p-6.5">
      {/* Watermarked Preview overlay if form is empty */}
      {!isFilled && (
        <div className="absolute inset-0 bg-gray-50/50 backdrop-blur-[1.5px] z-20 flex items-center justify-center pointer-events-none">
          <div className="rotate-[-24deg] border-4 border-dashed border-gray-300 text-gray-300 font-heading font-black text-2xl tracking-widest px-6 py-3.5 rounded-2xl select-none">
            INVOICE PREVIEW
          </div>
        </div>
      )}

      {/* Invoice Layout Header */}
      <div className="space-y-6">
        <div className="flex justify-between items-start pb-4 border-b border-gray-100">
          <div>
            <h4 className="font-heading font-extrabold text-base text-primary-950 flex items-center gap-1.5">
              <FileText className="h-4.5 w-4.5 text-primary-500" /> Commercial Invoice
            </h4>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              International Cargo Document
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-gray-400 uppercase">Invoice ID</span>
            <span className="font-bold text-gray-700 block font-mono text-xs">
              {data.invoiceNumber || 'INV-MOCK-9012'}
            </span>
          </div>
        </div>

        {/* Shipper & Consignee boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Shipper Info */}
          <div className={cn(
            'p-3.5 rounded-2xl border border-gray-100 bg-gray-50/40 transition-all duration-300',
            flashShipper ? 'ring-2 ring-primary-400 bg-primary-50/10' : ''
          )}>
            <div className="flex items-center gap-1.5 pb-1.5 border-b border-gray-100/50">
              <Building className="h-3.5 w-3.5 text-gray-400" />
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Shipper (Exporter)</span>
            </div>
            <div className="mt-2 text-xs font-semibold text-gray-700 space-y-1">
              <div className="font-bold text-primary-950 truncate">{data.shipperName || 'Your Business Name'}</div>
              <div className="text-gray-500 truncate text-[11px]">{data.shipperAddress || '123 Export Lane, Mumbai'}</div>
              <div className="text-[10px] font-bold text-gray-400">IEC Code: {data.shipperIEC || 'N/A'}</div>
            </div>
          </div>

          {/* Consignee Info */}
          <div className={cn(
            'p-3.5 rounded-2xl border border-gray-100 bg-gray-50/40 transition-all duration-300',
            flashConsignee ? 'ring-2 ring-primary-400 bg-primary-50/10' : ''
          )}>
            <div className="flex items-center gap-1.5 pb-1.5 border-b border-gray-100/50">
              <User className="h-3.5 w-3.5 text-gray-400" />
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Consignee (Importer)</span>
            </div>
            <div className="mt-2 text-xs font-semibold text-gray-700 space-y-1">
              <div className="font-bold text-primary-950 truncate">{data.consigneeName || 'Consignee Name'}</div>
              <div className="text-gray-500 truncate text-[11px]">{data.consigneeAddress || 'Importer Address'}</div>
              <div className="text-[10px] font-bold text-primary-500">{data.consigneeCountry || 'Destination Country'}</div>
            </div>
          </div>
        </div>

        {/* Invoice parameters details */}
        <div className={cn(
          'p-3 border border-gray-100 rounded-xl bg-gray-50/20 grid grid-cols-3 gap-2 text-center text-xs font-semibold transition-all duration-300',
          flashDetails ? 'ring-2 ring-primary-400 bg-primary-50/10' : ''
        )}>
          <div>
            <span className="text-[9px] font-bold text-gray-400 uppercase block">Incoterms</span>
            <span className="text-primary-950 font-bold block mt-0.5">{data.incoterms || 'DDP'}</span>
          </div>
          <div>
            <span className="text-[9px] font-bold text-gray-400 uppercase block">Reason</span>
            <span className="text-primary-950 font-bold block mt-0.5">{data.reasonForExport || 'Sale'}</span>
          </div>
          <div>
            <span className="text-[9px] font-bold text-gray-400 uppercase block">Currency</span>
            <span className="text-primary-950 font-bold block mt-0.5">{data.currency || 'USD'}</span>
          </div>
        </div>

        {/* Product line items preview table */}
        <div className={cn(
          'space-y-2.5 transition-all duration-300',
          flashItems ? 'ring-2 ring-primary-400 bg-primary-50/5 p-2 rounded-2xl' : ''
        )}>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Line Items Summary</span>
          <div className="border border-gray-100 rounded-xl overflow-hidden text-xs">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100 text-gray-400 font-bold">
                  <th className="p-2 w-1/3">Item Description</th>
                  <th className="p-2 text-center">HS Code</th>
                  <th className="p-2 text-center">Qty</th>
                  <th className="p-2 text-right">Value</th>
                </tr>
              </thead>
              <tbody>
                {!data.lineItems || data.lineItems.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-gray-400 italic">No line items declared</td>
                  </tr>
                ) : (
                  data.lineItems.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100/50 hover:bg-gray-50/20">
                      <td className="p-2 font-bold text-gray-700 truncate max-w-[120px]">{item.description || 'Apparel item'}</td>
                      <td className="p-2 text-center text-gray-500 font-mono text-[11px]">{item.hsCode || '0000.00.00'}</td>
                      <td className="p-2 text-center font-bold text-gray-700">{item.quantity || 1}</td>
                      <td className="p-2 text-right font-extrabold text-primary-950">
                        {data.currency === 'INR' ? '₹' : '$'}{(item.unitValue || 0).toFixed(2)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Invoice Totals Footer */}
      <div className={cn(
        'pt-4 mt-6 border-t border-gray-100 flex items-center justify-between text-xs transition-all duration-300',
        flashItems ? 'bg-primary-50/5 p-2 rounded-xl' : ''
      )}>
        <div className="space-y-1">
          <span className="text-gray-400 font-semibold block">Total Weight: <span className="text-gray-700 font-bold">{totalWeight.toFixed(2)} kg</span></span>
          <span className="text-gray-400 font-semibold block">Product Count: <span className="text-gray-700 font-bold">{data.lineItems?.length || 0} items</span></span>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-bold text-gray-400 uppercase block">Declared Grand Value</span>
          <span className="text-base font-black text-primary-950 mt-0.5 block">
            {data.currency === 'INR' ? '₹' : '$'}{totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>
    </div>
  );
};
