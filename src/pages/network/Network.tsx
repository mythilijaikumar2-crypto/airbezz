import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Globe2,
  CheckCircle2,
  Server,
  Activity,
  ArrowRight,
  TrendingUp,
  Search,
  Wifi,
  Sparkles,
  Map
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { PincodeChecker } from '@/components/shared/PincodeChecker';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const Network: React.FC = () => {
  const stats = [
    { label: 'Carrier Connections', value: '25+', sub: 'Direct APIs integrated' },
    { label: 'Global Coverage', value: '220+', sub: 'Countries & territories' },
    { label: 'Carrier API Uptime', value: '99.98%', sub: 'Real-time telemetry' },
    { label: 'Daily SLA Audits', value: '2.5M+', sub: 'Automated lane audits' },
  ];

  const carriers = [
    {
      name: 'DHL Express',
      type: 'Air Express',
      coverage: 'Global (220+ Countries)',
      transit: '1-3 Business Days',
      uptime: '99.99%',
      status: 'Online',
      statusVariant: 'success' as const,
      color: 'border-amber-100 bg-amber-50/10 text-amber-600',
    },
    {
      name: 'FedEx Global',
      type: 'Priority Freight',
      coverage: 'Global (200+ Countries)',
      transit: '2-4 Business Days',
      uptime: '99.97%',
      status: 'Online',
      statusVariant: 'success' as const,
      color: 'border-purple-100 bg-purple-50/10 text-purple-600',
    },
    {
      name: 'UPS Worldwide',
      type: 'Economy Air',
      coverage: 'North America & Europe',
      transit: '3-5 Business Days',
      uptime: '99.95%',
      status: 'Online',
      statusVariant: 'success' as const,
      color: 'border-amber-900/10 bg-amber-900/5 text-amber-800',
    },
    {
      name: 'Aramex Direct',
      type: 'Middle East Express',
      coverage: 'Middle East & Asia',
      transit: '2-3 Business Days',
      uptime: '99.91%',
      status: 'Online',
      statusVariant: 'success' as const,
      color: 'border-red-100 bg-red-50/10 text-red-600',
    },
    {
      name: 'DP World',
      type: 'Ocean Freight',
      coverage: 'Major Sea Lanes',
      transit: '12-25 Days',
      uptime: '99.88%',
      status: 'Online',
      statusVariant: 'success' as const,
      color: 'border-blue-100 bg-blue-50/10 text-blue-600',
    },
    {
      name: 'BlueDart Express',
      type: 'India Last-Mile',
      coverage: 'India Only (Domestic)',
      transit: '1-2 Business Days',
      uptime: '99.76%',
      status: 'Maintenance',
      statusVariant: 'warning' as const,
      color: 'border-yellow-100 bg-yellow-50/10 text-yellow-600',
    },
  ];

  return (
    <div className="relative overflow-hidden w-full bg-white text-left">
      {/* Background Orbs */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 h-80 w-full max-w-7xl bg-radial-to-b from-primary-200/10 via-transparent to-transparent blur-3xl pointer-events-none" />

      {/* Header section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-12 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-50 border border-primary-100/50 mb-6"
        >
          <Activity className="h-4 w-4 text-primary-600" />
          <span className="text-xs font-bold text-primary-800 tracking-wide uppercase">Real-Time Carrier Network</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-heading font-extrabold text-primary-950 tracking-tight leading-tight"
        >
          Global Carrier Integrations <br />
          <span className="gradient-text">Connected by Real-Time Telemetry APIs</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed max-w-2xl mx-auto mt-4"
        >
          Avoid complex contracts with multiple shipping lines. Connect with pre-negotiated volume discount carriers and trigger automated route switches based on real-time SLAs.
        </motion.p>
      </section>

      {/* Stats Counter Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-gray-50 border border-gray-100 rounded-3xl p-8 shadow-sm">
          {stats.map((s, idx) => (
            <div key={idx} className="flex flex-col gap-1 text-center lg:text-left">
              <span className="text-3xl sm:text-4xl font-heading font-extrabold text-primary-950 tracking-tight">{s.value}</span>
              <span className="text-xs font-bold text-primary-800 uppercase">{s.label}</span>
              <span className="text-[11px] text-gray-400 font-semibold">{s.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Network Status & Carrier Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-heading font-extrabold text-primary-950 tracking-tight flex items-center gap-2">
              <Server className="h-5.5 w-5.5 text-primary-600" /> Carrier Partner Directory
            </h2>
            <p className="text-sm text-gray-500 font-medium">Click and inspect active carrier status, coverage limits, and transit timelines.</p>
          </div>
          
          <Badge variant="success" className="flex items-center gap-1">
            <Wifi className="h-3 w-3" /> Core Network Active
          </Badge>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {carriers.map((c, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card isHoverable={true} className="p-6 bg-white border border-gray-100 rounded-2xl flex flex-col justify-between h-full">
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <h3 className="font-heading font-extrabold text-base text-primary-950">{c.name}</h3>
                    <Badge variant={c.statusVariant}>{c.status}</Badge>
                  </div>
                  
                  <div className="flex flex-col gap-1 text-xs font-semibold text-gray-500">
                    <span className="text-[10px] font-extrabold text-gray-400 uppercase">Service Mode</span>
                    <p className="text-gray-800 font-bold">{c.type}</p>
                  </div>

                  <div className="flex flex-col gap-1 text-xs font-semibold text-gray-500">
                    <span className="text-[10px] font-extrabold text-gray-400 uppercase">Coverage Zone</span>
                    <p className="text-gray-800 font-bold">{c.coverage}</p>
                  </div>

                  <div className="flex flex-col gap-1 text-xs font-semibold text-gray-500">
                    <span className="text-[10px] font-extrabold text-gray-400 uppercase">Avg SLA Transit</span>
                    <p className="text-gray-800 font-bold">{c.transit}</p>
                  </div>

                  <div className="flex items-center justify-between text-xs font-bold border-t border-gray-50 pt-3.5 mt-1">
                    <span className="text-gray-400">API Health</span>
                    <span className="text-emerald-600 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {c.uptime}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Pincode checker Integration */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 border-t border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">Serviceability</span>
            <h2 className="text-2xl font-heading font-extrabold text-primary-950 tracking-tight">
              Coverage & SLA Route Checker
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
              Enter details in the routing simulation tool to test if a courier partner covers a specific local ZIP/pincode, has cash-on-delivery support, or active custom desks.
            </p>
            <div className="flex flex-col gap-2.5 mt-2">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                <span>Verify international remote area surcharges</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                <span>Check custom duty restrictions instantly</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 w-full bg-white shadow-xl shadow-gray-100 rounded-3xl border border-gray-100 overflow-hidden">
            <PincodeChecker variant="full" />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative z-10 bg-primary-950 py-16 text-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-radial-to-b from-primary-900/30 to-primary-950 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center gap-6">
          <Sparkles className="h-8 w-8 text-primary-400 animate-pulse" />
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold tracking-tight max-w-xl">
            Plug Airbeez API to Streamline Your Shipping
          </h2>
          <p className="text-sm text-primary-200/80 font-medium max-w-md">
            Integrate with 25+ major logistics channels with one single developer token.
          </p>
          <div className="flex gap-4 mt-2">
            <Link to="/register">
              <Button size="md" className="shadow-lg shadow-primary-500/20">
                Get API Token
              </Button>
            </Link>
            <Link to="/login?demo=true">
              <Button size="md" variant="glass">
                Test Developer Sandbox
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
