import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Globe2,
  Building2,
  Sparkles,
  ShieldCheck,
  Truck,
  ArrowRight,
  TrendingUp,
  Cpu,
  Layers,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const Solutions: React.FC = () => {
  const targetSolutions = [
    {
      icon: Globe2,
      badge: 'B2C / B2B Export',
      title: 'Cross-Border Shipping Aggregations',
      desc: 'Connect to global lanes with pre-integrated customs and cargo agents. We automatically negotiate space slots, handle documentation compliance, and combine express couriers to save up to 34% per parcel.',
      benefits: ['Consolidated global manifest generation', 'HS Code classification engine', 'Duty & Tax (DDP/DDU) calculation'],
      gradient: 'from-blue-500 to-indigo-600',
    },
    {
      icon: Cpu,
      badge: 'E-Commerce Integrations',
      title: 'Automated E-Commerce Fulfillment',
      desc: 'Sync orders automatically from platforms like Shopify, WooCommerce, Magento, and Amazon. Route parcels using AI rules based on destination, weight, customer SLAs, and active courier health.',
      benefits: ['One-click storefront integration', 'Bulk shipping label generation', 'Instant order status feedback loop'],
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      icon: Building2,
      badge: 'Enterprise Supply Chain',
      title: 'Custom Brokerage & Cargo desk',
      desc: 'Designed for large-scale enterprise merchants importing and exporting full container loads (FCL/LCL). We handle end-to-end multi-modal transfers, air freights, and border clearance audits automatically.',
      benefits: ['Authorized Economic Operator (AEO) clearing', 'Digital commercial invoice audit', 'SLA backed port clearance times'],
      gradient: 'from-amber-500 to-orange-600',
    },
  ];

  const industryUseCases = [
    {
      title: 'D2C Retail & Fashion',
      desc: 'Ship apparel worldwide with optimized weight slabs, tracking, and seamless RTO / return desk management.',
    },
    {
      title: 'High-Value Electronics',
      desc: 'Full cargo insurance coverage, real-time GPS tracking, and secure OTP-based delivery endpoints.',
    },
    {
      title: 'Industrial Spares',
      desc: 'Heavy cargo air freight channels, custom clearance advisory, and reliable multi-modal logistics coordination.',
    },
  ];

  return (
    <div className="relative overflow-hidden w-full bg-white">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none" />
      
      {/* Header section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-50 border border-primary-100/50 mb-6"
        >
          <TrendingUp className="h-4 w-4 text-primary-600" />
          <span className="text-xs font-bold text-primary-800 tracking-wide uppercase">Tailored Logistics Solutions</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-heading font-extrabold text-primary-950 tracking-tight leading-tight"
        >
          Modern Shipping Solutions <br />
          <span className="gradient-text">Designed for E-Commerce & Enterprises</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed max-w-2xl mx-auto mt-4"
        >
          Consolidate international shipping, custom brokers, and last-mile operations into one scalable dashboard. Simplify your logistics and scale globally.
        </motion.p>
      </section>

      {/* Main Solutions Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {targetSolutions.map((sol, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card isHoverable={true} className="h-full flex flex-col justify-between p-8 bg-white/50 backdrop-blur-md border-gray-100 rounded-3xl">
                <div className="flex flex-col gap-5 text-left">
                  <div className={`h-12 w-12 rounded-2xl bg-gradient-to-tr ${sol.gradient} flex items-center justify-center text-white shadow-md`}>
                    <sol.icon className="h-5.5 w-5.5" />
                  </div>
                  
                  <div>
                    <span className="text-[10px] font-extrabold text-primary-600 uppercase tracking-widest bg-primary-50 px-2.5 py-1 rounded-md">
                      {sol.badge}
                    </span>
                    <h3 className="font-heading font-extrabold text-xl text-primary-950 mt-3.5 leading-snug">
                      {sol.title}
                    </h3>
                  </div>

                  <p className="text-sm text-gray-500 leading-relaxed font-medium">
                    {sol.desc}
                  </p>

                  <div className="h-px bg-gray-100 my-2" />

                  <ul className="flex flex-col gap-2.5">
                    {sol.benefits.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 text-xs font-semibold text-gray-600">
                        <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <Link to="/register">
                    <Button className="w-full justify-between" variant="primary" size="md">
                      Deploy Solution <ChevronRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Industries / Use Cases */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-16 border-t border-gray-100 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">Verticals</span>
            <h2 className="text-3xl font-heading font-extrabold text-primary-950 tracking-tight leading-tight">
              Supported Product Segments
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
              We specialize in vertical-specific shipping lanes, custom regulatory configurations, and cargo handles.
            </p>
            <div className="mt-2">
              <Link to="/login?demo=true">
                <Button variant="outline" size="sm">
                  View Case Studies <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {industryUseCases.map((uc, index) => (
              <div key={index} className="p-6 rounded-2xl bg-gray-50 border border-gray-100/50 flex flex-col gap-3">
                <div className="h-8 w-8 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
                  <Layers className="h-4 w-4" />
                </div>
                <h4 className="font-heading font-bold text-sm text-primary-950">{uc.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Callout */}
      <section className="relative z-10 bg-primary-950 py-16 text-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-radial-to-b from-primary-900/30 to-primary-950 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center gap-6">
          <Sparkles className="h-8 w-8 text-primary-400 animate-pulse" />
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold tracking-tight max-w-xl">
            Want to see how Airbeez optimizes your shipping routing?
          </h2>
          <p className="text-sm text-primary-200/80 font-medium max-w-md">
            Integrate your storefront in just 5 minutes or explore our pre-configured sandbox dashboard.
          </p>
          <div className="flex gap-4 mt-2">
            <Link to="/register">
              <Button size="md" className="shadow-lg shadow-primary-500/20">
                Get Started Free
              </Button>
            </Link>
            <Link to="/login?demo=true">
              <Button size="md" variant="glass">
                Explore Demo Console
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
