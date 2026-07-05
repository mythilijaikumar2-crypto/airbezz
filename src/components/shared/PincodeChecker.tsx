/**
 * ====================================================
 * CLIENT-FACING EXPLANATION
 * ====================================================
 * Module: Pincode Serviceability Checker
 * Client explanation: "This tool lets a customer or business instantly check if a particular delivery pincode is serviceable before booking a shipment — showing which courier partners deliver there, whether Cash on Delivery is available, and how many days delivery will take. This reduces failed shipment bookings and improves customer trust before checkout."
 */

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Check, 
  X, 
  AlertCircle, 
  Loader2, 
  MapPin, 
  Mail, 
  CheckCircle2, 
  Building2 
} from 'lucide-react';
import { checkPincodeServiceability, registerPincodeNotification } from '@/services/pincodeService';
import type { CourierServiceability } from '@/types/pincode';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/cn';

interface PincodeCheckerProps {
  variant?: 'compact' | 'full';
}

const pincodeSchema = z.object({
  pincode: z.string()
    .length(6, 'Pincode must be exactly 6 digits')
    .regex(/^\d+$/, 'Pincode must contain numeric characters only'),
});

const notifySchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type PincodeSchema = z.infer<typeof pincodeSchema>;
type NotifySchema = z.infer<typeof notifySchema>;

export const PincodeChecker: React.FC<PincodeCheckerProps> = ({ variant = 'full' }) => {
  const [results, setResults] = useState<CourierServiceability[] | null>(null);
  const [isServiceable, setIsServiceable] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [searchedCode, setSearchedCode] = useState('');
  
  // Notification states
  const [notified, setNotified] = useState(false);
  const [isSubmittingNotify, setIsSubmittingNotify] = useState(false);

  const { register, handleSubmit, formState: { errors }, resetField } = useForm<PincodeSchema>({
    resolver: zodResolver(pincodeSchema),
  });

  const { register: registerNotify, handleSubmit: handleSubmitNotify, formState: { errors: notifyErrors }, reset: resetNotify } = useForm<NotifySchema>({
    resolver: zodResolver(notifySchema),
  });

  const onSubmit = async (data: PincodeSchema) => {
    setIsLoading(true);
    setResults(null);
    setNotified(false);
    
    try {
      const response = await checkPincodeServiceability(data.pincode);
      setSearchedCode(data.pincode);
      setIsServiceable(response.serviceable);
      if (response.serviceable) {
        setResults(response.couriers);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const onNotifySubmit = async (data: NotifySchema) => {
    setIsSubmittingNotify(true);
    try {
      await registerPincodeNotification({
        pincode: searchedCode,
        email: data.email
      });
      setNotified(true);
      resetNotify();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingNotify(false);
    }
  };

  // Stagger container animation configs
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      {/* Search Console */}
      <Card isHoverable={false} className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 w-full relative">
            <Input
              {...register('pincode')}
              label="Delivery Area Pincode"
              placeholder="Enter 6-digit code (e.g. 400001, 999999)"
              type="text"
              maxLength={6}
              error={errors.pincode?.message}
              leftIcon={<MapPin className="h-4.5 w-4.5" />}
            />
          </div>
          <Button 
            type="submit" 
            isLoading={isLoading} 
            className="w-full sm:w-auto shadow-lg shadow-primary-500/10 min-w-[140px] h-[46px] rounded-xl"
          >
            {isLoading ? 'Checking...' : 'Check Coverage'}
            {!isLoading && <Search className="h-4 w-4 ml-1" />}
          </Button>
        </form>
      </Card>

      {/* Screen Reader Live announcer */}
      <div className="sr-only" aria-live="polite">
        {isLoading && 'Analyzing serviceability for entered zip code.'}
        {results && `Found ${results.length} serviceable courier options.`}
        {!isServiceable && `Area code ${searchedCode} is currently outside our service coverage.`}
      </div>

      {/* Dynamic states displays */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-4 w-full"
          >
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="h-20 bg-gray-100 rounded-2xl animate-pulse" />
            ))}
          </motion.div>
        )}

        {!isLoading && !isServiceable && (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >
            <Card isHoverable={false} className="flex flex-col items-center justify-center p-8 text-center border-rose-100 bg-rose-50/10">
              <div className="h-14 w-14 rounded-full bg-rose-50 flex items-center justify-center mb-4 text-rose-500">
                <X className="h-7 w-7" />
              </div>
              <h3 className="font-heading font-extrabold text-lg text-primary-950">Out of Coverage Zone</h3>
              <p className="text-sm text-gray-500 mt-1 max-w-sm">
                ZIP code <span className="font-bold text-primary-950">{searchedCode}</span> is currently not serviceable by our carrier network.
              </p>

              {/* Notify form */}
              <div className="mt-6 w-full max-w-md bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                {notified ? (
                  <div className="flex flex-col items-center gap-2 py-2">
                    <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                    <h4 className="font-bold text-xs text-primary-950">Notification Confirmed</h4>
                    <p className="text-[11px] text-gray-400">We will mail you when lanes open to {searchedCode}.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitNotify(onNotifySubmit)} className="flex flex-col gap-3">
                    <p className="text-xs font-bold text-left text-primary-950">Notify me when coverage expands:</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="flex-1">
                        <input
                          {...registerNotify('email')}
                          type="email"
                          placeholder="partner@company.com"
                          className="w-full text-xs font-semibold px-3 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-hidden focus:border-primary-500 focus:bg-white"
                        />
                        {notifyErrors.email && (
                          <span className="text-[10px] text-red-500 font-semibold block text-left mt-1">{notifyErrors.email.message}</span>
                        )}
                      </div>
                      <Button type="submit" size="sm" isLoading={isSubmittingNotify}>
                        Submit Email
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </Card>
          </motion.div>
        )}

        {!isLoading && results && (
          <motion.div
            key="success"
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="w-full"
          >
            {/* Desktop Full View Table */}
            {variant === 'full' && (
              <div className="hidden md:block w-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-glass">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="px-6 py-4 font-bold text-gray-500 text-xs uppercase">Carrier</th>
                      <th className="px-6 py-4 font-bold text-gray-500 text-xs uppercase">COD Support</th>
                      <th className="px-6 py-4 font-bold text-gray-500 text-xs uppercase">SLA Est. Delivery</th>
                      <th className="px-6 py-4 font-bold text-gray-500 text-xs uppercase">Prepaid Cost</th>
                      <th className="px-6 py-4 font-bold text-gray-500 text-xs uppercase">COD Fee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100/50">
                    {results.map((row, idx) => (
                      <motion.tr 
                        key={idx} 
                        variants={itemVariants}
                        className="hover:bg-primary-50/10 transition-colors"
                      >
                        <td className="px-6 py-4 font-bold text-primary-950 flex items-center gap-3">
                          <div className="h-9 w-9 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center font-bold text-sm">
                            {row.logo}
                          </div>
                          {row.carrier}
                        </td>
                        <td className="px-6 py-4">
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                          >
                            <Badge variant={row.codSupported ? 'success' : 'default'}>
                              {row.codSupported ? 'COD Available' : 'Prepaid Only'}
                            </Badge>
                          </motion.div>
                        </td>
                        <td className="px-6 py-4 text-gray-700 font-semibold">{row.estDays}</td>
                        <td className="px-6 py-4 font-extrabold text-primary-950">${row.prepaidCharge.toFixed(2)}</td>
                        <td className="px-6 py-4 text-gray-600 font-semibold">{row.codSupported ? `$${row.codCharge.toFixed(2)}` : '-'}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Mobile Stacked Card View (Also matches Compact variant) */}
            <div className={cn(
              "grid grid-cols-1 gap-4",
              variant === 'full' ? 'md:hidden' : 'w-full'
            )}>
              {results.map((row, idx) => (
                <motion.div 
                  key={idx}
                  variants={itemVariants}
                >
                  <Card isHoverable={true} className="flex flex-col gap-3 p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center font-bold text-sm">
                          {row.logo}
                        </div>
                        <h4 className="font-heading font-extrabold text-sm text-primary-950">{row.carrier}</h4>
                      </div>
                      <Badge variant={row.codSupported ? 'success' : 'default'}>
                        {row.codSupported ? 'COD' : 'Prepaid'}
                      </Badge>
                    </div>

                    <div className="h-px bg-gray-50" />

                    <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                      <span>Delivery SLA:</span>
                      <span className="text-primary-950 font-bold">{row.estDays}</span>
                    </div>

                    <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                      <span>Charges (Prepaid / COD):</span>
                      <span className="text-primary-950 font-extrabold">
                        ${row.prepaidCharge.toFixed(2)} / {row.codSupported ? `$${row.codCharge.toFixed(2)}` : '-'}
                      </span>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
