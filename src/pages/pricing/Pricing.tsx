import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Sparkles,
  Calculator,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  PiggyBank
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export const Pricing: React.FC = () => {
  const [shipments, setShipments] = useState(500);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const plans = [
    {
      name: 'Starter',
      badge: 'For D2C Startups',
      platformFee: '₹0',
      description: 'Perfect for merchants shipping fewer than 100 parcels per month. Start shipping instantly with pay-as-you-go credit.',
      surcharge: '₹12 per AWB booking',
      features: [
        'Sync up to 2 storefronts',
        'Standard Air & Ocean lanes',
        'Automated label generation',
        'Basic email & chat support',
      ],
      popular: false,
      cta: 'Create Free Profile',
    },
    {
      name: 'Growth',
      badge: 'Best Value',
      platformFee: '₹2,499',
      sub: '/month',
      description: 'Designed for scaling e-commerce brands shipping 100 to 1,000 parcels per month. Unleash AI neural routing.',
      surcharge: '₹4 per AWB booking',
      features: [
        'Sync unlimited storefronts',
        'AI Smart Carrier Routing active',
        'Automated customs documentation',
        'Weight dispute desk access',
        'Priority SLA support (4hr response)',
      ],
      popular: true,
      cta: 'Start 14-day Free Trial',
    },
    {
      name: 'Enterprise',
      badge: 'High Volume Operators',
      platformFee: 'Custom Pricing',
      description: 'For businesses shipping over 1,000 parcels per month or requiring custom freight brokerage lanes.',
      surcharge: '₹0 surcharge',
      features: [
        'Dedicated custom brokerage desk',
        'Multi-currency wallet settlements',
        'Custom webhook API integration',
        'Dedicated account manager',
        'SLA clearance guarantee',
      ],
      popular: false,
      cta: 'Contact Sales Desk',
    },
  ];

  const faqs = [
    {
      q: 'How does the pay-as-you-go system work?',
      a: 'You pre-fund your shipping wallet (inside your account ledger) using credit cards, net banking, or wire transfers. Every time you generate a shipment label, the carrier rate is deducted from your wallet balance. There are no surprise monthly invoices.',
    },
    {
      q: 'Do you charge a weight dispute security deposit?',
      a: 'No! Unlike other shipping aggregators, we do not freeze your wallet credits for open weight disputes. We use digital automated scale logs to dispute overcharges with carriers directly on your behalf.',
    },
    {
      q: 'Can I import my own direct carrier contracts?',
      a: 'Yes, Enterprise tier users can plug in their own FedEx, DHL, or UPS account credentials. You can use our neural routing dashboard while paying your own negotiated rates directly to your carriers.',
    },
    {
      q: 'Are there any setup fees or hidden costs?',
      a: 'Absolutely none. All rates shown in our rate calculator include fuel surcharges, emergency surcharges, and remote area zones. Customs clearance charges are detailed transparently before booking.',
    },
  ];

  // Interactive slider calculations
  const calculateSavings = (vol: number) => {
    // Estimations: Base shipping savings + AI routing optimizations
    const avgShippingCost = 450; // ₹450 average
    const standardCost = vol * avgShippingCost;
    // AI saving rate varies from 12% to 34% based on volume
    const savingRate = vol < 500 ? 0.15 : vol < 2000 ? 0.24 : 0.34;
    const savings = Math.round(standardCost * savingRate);
    return {
      savings: savings.toLocaleString('en-IN'),
      discount: Math.round(savingRate * 100),
    };
  };

  const calcResults = calculateSavings(shipments);

  return (
    <div className="relative overflow-hidden w-full bg-white text-left">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none" />

      {/* Header section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-12 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-50 border border-primary-100/50 mb-6"
        >
          <PiggyBank className="h-4 w-4 text-primary-600" />
          <span className="text-xs font-bold text-primary-800 tracking-wide uppercase">Transparent Pricing Plans</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-heading font-extrabold text-primary-950 tracking-tight leading-tight"
        >
          Predictable Shipping Fees. <br />
          <span className="gradient-text">Zero Platform Lock-ins.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed max-w-2xl mx-auto mt-4"
        >
          Choose a plan that fits your current volume tier. Grow your business without worrying about sudden subscription spikes or locked credits.
        </motion.p>
      </section>

      {/* Pricing Cards Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((p, idx) => (
            <Card
              key={idx}
              isHoverable={true}
              className={`p-8 bg-white border flex flex-col justify-between h-full relative ${
                p.popular ? 'border-primary-500 ring-2 ring-primary-500/10' : 'border-gray-100'
              } rounded-3xl`}
            >
              {p.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-600 to-secondary-500 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                  Most Popular Plan
                </span>
              )}

              <div className="flex flex-col gap-6">
                <div>
                  <span className="text-[10px] font-extrabold text-primary-600 uppercase tracking-widest bg-primary-50 px-2 py-0.5 rounded-sm">
                    {p.badge}
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl text-primary-950 mt-4 leading-tight">{p.name}</h3>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-heading font-extrabold text-primary-950">{p.platformFee}</span>
                  {p.sub && <span className="text-xs text-gray-400 font-bold">{p.sub}</span>}
                </div>

                <p className="text-xs text-gray-500 leading-relaxed font-semibold">{p.description}</p>
                <div className="text-xs font-bold text-gray-400 border-b border-gray-50 pb-4">
                  Surcharge: <span className="text-primary-950 font-extrabold">{p.surcharge}</span>
                </div>

                <ul className="flex flex-col gap-3">
                  {p.features.map((f, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs font-semibold text-gray-600">
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <Link to="/register">
                  <Button variant={p.popular ? 'primary' : 'outline'} className="w-full">
                    {p.cta}
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Interactive Volume Savings Calculator */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 border-t border-gray-100">
        <div className="bg-gradient-to-br from-primary-900 to-primary-950 rounded-3xl p-8 lg:p-12 text-white shadow-xl flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6 w-full">
            <span className="text-xs font-bold text-primary-400 uppercase tracking-widest flex items-center gap-1.5">
              <Calculator className="h-4.5 w-4.5" /> Volume Savings Estimator
            </span>
            <h2 className="text-3xl font-heading font-extrabold tracking-tight leading-tight">
              See How Much You Save with Airbeez AI Routing
            </h2>
            <p className="text-sm text-primary-200/80 font-medium leading-relaxed">
              Drag the slider to match your estimated monthly shipments. We instantly estimate your freight volume discount and optimized neural routing savings.
            </p>

            <div className="flex flex-col gap-2 mt-4">
              <div className="flex justify-between text-xs font-extrabold tracking-wider text-primary-300">
                <span>100 SHIPMENTS</span>
                <span>5,000 SHIPMENTS</span>
              </div>
              <input
                type="range"
                min="100"
                max="5000"
                step="50"
                value={shipments}
                onChange={(e) => setShipments(Number(e.target.value))}
                className="w-full h-2 bg-primary-800 rounded-lg appearance-none cursor-pointer accent-white"
              />
              <div className="text-center font-heading font-extrabold text-xl mt-2 text-white">
                {shipments} Shipments / Month
              </div>
            </div>
          </div>

          <div className="w-full lg:w-80 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col justify-between gap-6">
            <div className="text-center">
              <span className="text-[10px] font-extrabold text-primary-300 uppercase tracking-wider">Average Discount</span>
              <p className="text-4xl font-heading font-extrabold text-white mt-1">~{calcResults.discount}%</p>
            </div>

            <div className="h-px bg-white/10" />

            <div className="text-center">
              <span className="text-[10px] font-extrabold text-primary-300 uppercase tracking-wider">Est. Monthly Savings</span>
              <p className="text-3xl font-heading font-extrabold text-emerald-400 mt-1">₹{calcResults.savings}</p>
              <p className="text-[10px] text-primary-200 mt-1.5 font-medium">Compared to generic list tariffs</p>
            </div>

            <Link to="/register">
              <Button size="md" className="w-full justify-between shadow-md" variant="primary">
                Claim Shipping Discount <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-12 border-t border-gray-100">
        <h2 className="text-2xl font-heading font-extrabold text-primary-950 tracking-tight text-center flex items-center justify-center gap-2 mb-10">
          <HelpCircle className="h-6 w-6 text-primary-600" /> Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                className="bg-gray-50 border border-gray-100 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left font-heading font-bold text-sm text-primary-950 hover:text-primary-600 transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="h-4.5 w-4.5 text-gray-400" /> : <ChevronDown className="h-4.5 w-4.5 text-gray-400" />}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-xs text-gray-500 font-medium leading-relaxed border-t border-gray-100/50 pt-3">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
