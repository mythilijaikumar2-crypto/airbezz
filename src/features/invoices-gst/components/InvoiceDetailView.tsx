import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Download, 
  Check, 
  Loader2, 
  Building,
  CreditCard,
  AlertTriangle,
  Receipt
} from 'lucide-react';
import { SlideOverDrawer } from '@/components/ui/SlideOverDrawer';
import type { Invoice } from '../types/invoice.types';
import { usePayInvoiceMutation } from '../services/invoiceService';
import { formatCurrency } from '@/utils/formatCurrency';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

interface InvoiceDetailViewProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: Invoice | null;
  onPaymentSuccess: (message: string) => void;
}

export const InvoiceDetailView: React.FC<InvoiceDetailViewProps> = ({
  isOpen,
  onClose,
  invoice,
  onPaymentSuccess,
}) => {
  const payMutation = usePayInvoiceMutation();
  const [paySuccess, setPaySuccess] = useState(false);

  if (!invoice) return null;

  const handlePayNow = () => {
    payMutation.mutate(invoice.id, {
      onSuccess: () => {
        setPaySuccess(true);
        setTimeout(() => {
          setPaySuccess(false);
          onPaymentSuccess(`Payment successful! Invoice ${invoice.id} is now marked as Paid.`);
          onClose();
        }, 1500);
      }
    });
  };

  const getStatusBadge = (status: string) => {
    if (status === 'Paid') return <Badge variant="success">Paid</Badge>;
    if (status === 'Overdue') return <Badge variant="error" className="flex items-center gap-1"><AlertTriangle className="h-3 w-3" /> Overdue</Badge>;
    return <Badge variant="warning">Unpaid</Badge>;
  };

  // State calculations for tax headers
  const isIntrastate = invoice.consigneeState.toLowerCase() === 'maharashtra';

  return (
    <SlideOverDrawer
      isOpen={isOpen}
      onClose={onClose}
      title={`Tax Invoice - ${invoice.id}`}
    >
      <div className="space-y-6 text-left text-xs font-semibold">
        
        {/* Invoice Summary Status */}
        <div className="flex justify-between items-center p-4 bg-gray-50 border border-gray-100 rounded-2xl">
          <div>
            <span className="text-[9px] font-bold text-gray-400 uppercase block">Billing Period</span>
            <span className="text-gray-800 font-bold block mt-0.5">{invoice.billingPeriod}</span>
          </div>
          <div className="text-right">
            <span className="text-[9px] font-bold text-gray-400 uppercase block">Status</span>
            <div className="mt-0.5">
              {/* Smooth badge update transition */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={invoice.status + (paySuccess ? '-success' : '')}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  {paySuccess ? getStatusBadge('Paid') : getStatusBadge(invoice.status)}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Corporate Legal Headers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-gray-150/40">
          {/* Airbezz registered office */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1 font-bold text-primary-950">
              <Building className="h-3.5 w-3.5 text-primary-500" />
              <span>AIRBEZZ EXPRESS PRIVATE LIMITED</span>
            </div>
            <p className="text-[10px] text-gray-500 font-semibold leading-relaxed">
              SEZ Trade Wing, Terminal 3, Mumbai, Maharashtra - 400099
            </p>
            <div className="text-[9px] font-bold text-gray-400 font-mono">
              GSTIN: 27AAICA9012R1Z8
            </div>
          </div>

          {/* Merchant client details */}
          <div className="space-y-1.5">
            <span className="text-[9px] font-bold text-gray-400 uppercase block">Billed To (Consignee)</span>
            <div className="font-bold text-gray-900">Your Business Profile</div>
            <p className="text-[10px] text-gray-500 font-semibold leading-relaxed">
              Main Business Facility, Pune, {invoice.consigneeState}
            </p>
            <div className="text-[9px] font-bold text-primary-600">
              POS (Place of Supply): {invoice.consigneeState}
            </div>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="space-y-2.5">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Service Breakdown</span>
          <div className="border border-gray-100 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100 text-gray-400 font-bold">
                  <th className="p-2.5">Service Code / Details</th>
                  <th className="p-2.5 text-center">HSN</th>
                  <th className="p-2.5 text-right">Taxable (₹)</th>
                  <th className="p-2.5 text-right">Total (₹)</th>
                </tr>
              </thead>
              <tbody>
                {invoice.lineItems.map((item, idx) => (
                  <tr key={idx} className="border-b border-gray-100/50 hover:bg-gray-50/20">
                    <td className="p-2.5">
                      <span className="font-bold text-gray-700 block">{item.description.split(' (')[0]}</span>
                      <span className="text-[9px] text-gray-400 block mt-0.5">GST Rate: {item.gstRate}%</span>
                    </td>
                    <td className="p-2.5 text-center font-mono text-gray-500 text-[10px]">{item.hsnCode}</td>
                    <td className="p-2.5 text-right font-semibold text-gray-600">{formatCurrency(item.amount)}</td>
                    <td className="p-2.5 text-right font-bold text-gray-900">{formatCurrency(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tax breakdown summary box */}
        <div className="p-4 bg-gray-50 border border-gray-100 rounded-2xl space-y-3">
          <div className="flex justify-between border-b border-gray-150/40 pb-2">
            <span className="font-bold text-primary-950">Subtotal (Taxable Value)</span>
            <span className="font-bold text-gray-700">{formatCurrency(invoice.amount)}</span>
          </div>

          <div className="space-y-2 text-[11px] text-gray-600 font-semibold">
            {isIntrastate ? (
              <>
                <div className="flex justify-between">
                  <span>Central GST (CGST @ 9%)</span>
                  <span>{formatCurrency(invoice.gstBreakdown.cgst)}</span>
                </div>
                <div className="flex justify-between">
                  <span>State GST (SGST @ 9%)</span>
                  <span>{formatCurrency(invoice.gstBreakdown.sgst)}</span>
                </div>
              </>
            ) : (
              <div className="flex justify-between">
                <span>Integrated GST (IGST @ 18%)</span>
                <span>{formatCurrency(invoice.gstBreakdown.igst)}</span>
              </div>
            )}
            <div className="flex justify-between pt-1.5 border-t border-gray-150/30 font-bold text-gray-700">
              <span>Total Tax (GST)</span>
              <span>{formatCurrency(invoice.gstAmount)}</span>
            </div>
          </div>

          <div className="flex justify-between items-center pt-2.5 border-t border-gray-150/50">
            <span className="text-xs font-heading font-black text-primary-950">GRAND TOTAL (Inclusive of GST)</span>
            <span className="text-base font-black text-rose-600">{formatCurrency(invoice.total)}</span>
          </div>
        </div>

        {/* Action decision buttons */}
        <div className="pt-2">
          {invoice.status !== 'Paid' && !paySuccess ? (
            <motion.div whileTap={{ scale: 0.98 }}>
              <Button
                onClick={handlePayNow}
                disabled={payMutation.isPending}
                className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-1.5 shadow-md shadow-primary-500/10 text-xs"
              >
                {payMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Authorizing Payment Gateway...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" /> Pay Invoice {formatCurrency(invoice.total)}
                  </>
                )}
              </Button>
            </motion.div>
          ) : (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 rounded-xl flex items-center justify-center gap-1 text-xs">
              <Check className="h-4 w-4 stroke-3" /> Invoice Fully Settled
            </div>
          )}
        </div>
      </div>
    </SlideOverDrawer>
  );
};
