import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import heroBg from '@/assets/b1.mp4';
import { 
  ArrowRight, 
  Search, 
  MapPin, 
  TrendingUp, 
  Globe2, 
  Zap, 
  ShieldCheck, 
  Building2, 
  Plane, 
  Ship, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [trackNumber, setTrackNumber] = useState('');
  
  // Custom states for interactive routes
  const [activeRoute, setActiveRoute] = useState<string | null>(null);

  const stats = [
    { label: 'Carrier partners integrated', count: '25+', sub: 'Direct API integrations' },
    { label: 'Average custom clearance time', count: '<4 hrs', sub: 'Automated paper audits' },
    { label: 'SLA delivery assurance rate', count: '99.4%', sub: 'Pre-vetted express lanes' },
    { label: 'Active enterprise clients', count: '10K+', sub: 'Global e-commerce brands' },
  ];

  const valueProps = [
    {
      icon: Zap,
      title: 'AI Smart Carrier Routing',
      desc: 'Our neural routing engine instantly scores carrier combinations based on live transit times, custom clearance efficiency, and fuel surcharges.',
    },
    {
      icon: ShieldCheck,
      title: 'Guaranteed Customs Clearance',
      desc: 'Automatic commercial invoice audits ensure tax IDs, HS codes, and customs declarations align, minimizing border holds and clearance delays.',
    },
    {
      icon: Globe2,
      title: 'Unified Multi-Border Aggregator',
      desc: 'Establish multi-country logistics hubs with one contract. We handle local pickups, air freights, custom regulations, and last-mile shipments.',
    },
  ];

  const handleQuickTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackNumber.trim()) {
      navigate(`/login?demo=true&track=${trackNumber}`);
    }
  };

  // SVGs for courier logos mockups
  const couriers = [
    { name: 'DHL Express', color: 'text-amber-500' },
    { name: 'FedEx Global', color: 'text-purple-600' },
    { name: 'UPS Trade', color: 'text-amber-800' },
    { name: 'Aramex Direct', color: 'text-red-600' },
    { name: 'DP World', color: 'text-blue-700' },
  ];

  return (
    <div className="relative w-full">

      {/* ══════════════════════════════════════════════
          HERO — Sticky + Video + Animated Layers
      ══════════════════════════════════════════════ */}
      <section
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          zIndex: 0,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >

        {/* ── 1. Video with Ken Burns slow zoom ──────── */}
        <motion.video
          src={heroBg}
          autoPlay
          loop
          muted
          playsInline
          initial={{ scale: 1.12 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 18, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            zIndex: 0,
          }}
        />


        {/* ── 3. Blue/purple radial glow (top-left) ─── */}
        <motion.div
          animate={{ opacity: [0.35, 0.60, 0.35], scale: [1, 1.15, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: '-10%', left: '-5%',
            width: 600, height: 600, borderRadius: '50%', zIndex: 2,
            background: 'radial-gradient(circle, rgba(37,99,235,0.28) 0%, transparent 70%)',
            pointerEvents: 'none',
            filter: 'blur(40px)',
          }}
        />

        {/* ── 4. Cyan radial glow (bottom-right) ──────── */}
        <motion.div
          animate={{ opacity: [0.25, 0.50, 0.25], scale: [1, 1.2, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{
            position: 'absolute', bottom: '0%', right: '5%',
            width: 500, height: 500, borderRadius: '50%', zIndex: 2,
            background: 'radial-gradient(circle, rgba(6,182,212,0.22) 0%, transparent 70%)',
            pointerEvents: 'none',
            filter: 'blur(50px)',
          }}
        />

        {/* ── 5. Dot-grid noise ───────────────────────── */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 3,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          pointerEvents: 'none',
        }} />

        {/* ── 6. Floating particles ───────────────────── */}
        {!shouldReduceMotion && [
          { x: '12%', delay: 0,   dur: 9,  size: 3,  color: 'rgba(96,165,250,0.6)' },
          { x: '28%', delay: 1.5, dur: 12, size: 2,  color: 'rgba(167,139,250,0.5)' },
          { x: '45%', delay: 0.8, dur: 10, size: 4,  color: 'rgba(52,211,153,0.45)' },
          { x: '60%', delay: 2,   dur: 8,  size: 2,  color: 'rgba(96,165,250,0.4)' },
          { x: '75%', delay: 0.4, dur: 14, size: 3,  color: 'rgba(251,191,36,0.35)' },
          { x: '88%', delay: 1.2, dur: 11, size: 2,  color: 'rgba(167,139,250,0.5)' },
        ].map((p, i) => (
          <motion.div
            key={i}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '-20%', opacity: [0, 0.8, 0] }}
            transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: 'linear' }}
            style={{
              position: 'absolute',
              left: p.x,
              bottom: 0,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: p.color,
              zIndex: 4,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
              pointerEvents: 'none',
            }}
          />
        ))}

        {/* ══════════════════════════════════════════════
            HERO CONTENT
        ══════════════════════════════════════════════ */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">

          {/* Left Column — with glass backdrop for readability */}
          <div
            className="lg:col-span-6 text-left flex flex-col gap-7"
            style={{
              background: 'rgba(3, 7, 24, 0.45)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
              borderRadius: 24,
              border: '1px solid rgba(255,255,255,0.10)',
              padding: '40px 36px',
              boxShadow: '0 8px 40px rgba(0,0,0,0.25)',
            }}
          >

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22,1,0.36,1] as const }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '7px 16px', borderRadius: 999, width: 'fit-content',
                background: 'rgba(37,99,235,0.15)',
                border: '1px solid rgba(96,165,250,0.40)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <motion.span
                animate={{ rotate: [0, 15, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <TrendingUp size={14} color="#93c5fd" />
              </motion.span>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#93c5fd', letterSpacing: '0.09em', textTransform: 'uppercase' }}>
                AI-Driven Logistics Suite
              </span>
              {/* Live pulse dot */}
              <motion.span
                animate={{ scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', display: 'inline-block' }}
              />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22,1,0.36,1] as const }}
              style={{
                fontSize: 'clamp(2.4rem, 5.5vw, 4rem)',
                fontWeight: 900, lineHeight: 1.10,
                letterSpacing: '-0.035em', color: '#ffffff', margin: 0,
                textShadow: '0 2px 40px rgba(0,0,0,0.5)',
              }}
            >
              Global Logistics.<br />
              Cross-Border Shipping.<br />
              <motion.span
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                style={{
                  background: 'linear-gradient(90deg, #60a5fa, #a78bfa, #34d399, #60a5fa)',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: 'inline-block',
                }}
              >
                Unified by AI.
              </motion.span>
            </motion.h1>

            {/* Glowing underline bar */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.22,1,0.36,1] as const }}
              style={{
                height: 3, width: 120, borderRadius: 999,
                background: 'linear-gradient(90deg, #2563eb, #7c3aed, #06b6d4)',
                boxShadow: '0 0 16px rgba(37,99,235,0.5)',
                transformOrigin: 'left',
                marginTop: -16,
              }}
            />

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22,1,0.36,1] as const }}
              style={{
                fontSize: '1.05rem', color: 'rgba(203,213,225,0.92)',
                fontWeight: 500, lineHeight: 1.75, maxWidth: 520,
                textShadow: '0 1px 8px rgba(0,0,0,0.3)',
              }}
            >
              Consolidate your international freight, customs clearance, and global courier lanes into one unified SaaS platform. Optimize costs by up to 34% automatically.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}
            >
              <Link to="/register">
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(37,99,235,0.45)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '13px 28px', borderRadius: 999, border: 'none',
                    background: 'linear-gradient(135deg,#2563eb 0%,#7c3aed 100%)',
                    fontSize: 14.5, fontWeight: 700, color: 'white', cursor: 'pointer',
                    boxShadow: '0 4px 24px rgba(37,99,235,0.35)',
                  }}
                >
                  Get Started Free <ArrowRight size={16} />
                </motion.button>
              </Link>
              <Link to="/login?demo=true">
                <motion.button
                  whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.18)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '13px 28px', borderRadius: 999,
                    border: '1.5px solid rgba(255,255,255,0.30)',
                    background: 'rgba(255,255,255,0.10)',
                    backdropFilter: 'blur(12px)',
                    fontSize: 14.5, fontWeight: 600, color: 'rgba(226,232,240,0.95)', cursor: 'pointer',
                  }}
                >
                  Explore Demo
                </motion.button>
              </Link>
            </motion.div>

            {/* Quick Track Widget */}
            <motion.form
              onSubmit={handleQuickTrack}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              style={{
                display: 'flex', alignItems: 'center', gap: 0,
                background: 'rgba(255,255,255,0.10)',
                border: '1px solid rgba(255,255,255,0.22)',
                backdropFilter: 'blur(16px)',
                borderRadius: 16, padding: 6, maxWidth: 480,
              }}
            >
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 14 }}>
                <Search size={16} color="rgba(148,163,184,0.9)" style={{ flexShrink: 0 }} />
                <input
                  type="text"
                  placeholder="Track AWB / Container number…"
                  value={trackNumber}
                  onChange={(e) => setTrackNumber(e.target.value)}
                  style={{
                    flex: 1, fontSize: 13, fontWeight: 500, color: 'white',
                    background: 'transparent', border: 'none', outline: 'none',
                  }}
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  padding: '10px 20px', borderRadius: 12, border: 'none',
                  background: 'linear-gradient(135deg,#2563eb,#7c3aed)',
                  fontSize: 13, fontWeight: 700, color: 'white', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 6,
                }}
              >
                Track <ArrowRight size={13} />
              </motion.button>
            </motion.form>

            {/* Carrier logos */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}
            >
              <span style={{ fontSize: 10.5, fontWeight: 800, color: 'rgba(100,116,139,0.85)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Partnered
              </span>
              {couriers.map((c) => (
                <span key={c.name} style={{ fontSize: 11, fontWeight: 800, color: 'rgba(203,213,225,0.65)', letterSpacing: '-0.01em' }}>
                  {c.name}
                </span>
              ))}
            </motion.div>
          </div>

        {/* Right Column: Interactive Map & Live Path animation */}
        <motion.div
          className="lg:col-span-6 relative flex justify-center items-center"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22,1,0.36,1] as const }}
        >
          {/* Main Map Box — floating bob animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22,1,0.36,1] as const }}
            style={{ width: '100%' }}
          >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full relative rounded-3xl p-4 shadow-2xl overflow-hidden aspect-4/3 flex flex-col justify-between"
            style={{
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.20)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.40), 0 0 0 1px rgba(37,99,235,0.15)',
            }}
          >
            {/* World Map SVG + Glow Filter */}
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <svg viewBox="0 0 1000 500" className="w-full h-full select-none" fill="none">
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
                  </filter>
                </defs>
                {/* Continent outlines */}
                <path d="M100 150 L180 150 L200 180 L250 200 L240 250 L180 300 L120 320 Z M450 80 L520 80 L550 120 L580 100 L620 150 L580 200 L540 210 L500 190 Z M650 180 L750 200 L850 160 L920 220 L860 300 L760 320 Z M150 350 L220 380 L280 440 L200 480 L140 450 Z" stroke="rgba(96,165,250,0.25)" strokeWidth="1" strokeDasharray="2 4" fill="rgba(37,99,235,0.04)" />

                {/* Route paths */}
                <path d="M 220 180 Q 360 100, 520 140" stroke="rgba(139,92,246,0.5)" strokeWidth="1.5" strokeDasharray="4 6" />
                <path d="M 520 140 Q 640 180, 780 220" stroke="rgba(6,182,212,0.5)" strokeWidth="1.5" strokeDasharray="4 6" />
                <path d="M 780 220 Q 820 320, 880 380" stroke="rgba(37,99,235,0.5)" strokeWidth="1.5" strokeDasharray="4 6" />

                {/* Glowing route overlays */}
                <path d="M 220 180 Q 360 100, 520 140" stroke="#8b5cf6" strokeWidth="2.5" filter="url(#glow)" opacity="0.7" />
                <path d="M 520 140 Q 640 180, 780 220" stroke="#06b6d4" strokeWidth="2.5" filter="url(#glow)" opacity="0.7" />

                {/* Animated plane dots */}
                {!shouldReduceMotion && (
                  <>
                    <circle r="5" fill="#a78bfa" filter="url(#glow)">
                      <animateMotion dur="5s" repeatCount="indefinite" path="M 220 180 Q 360 100, 520 140" />
                    </circle>
                    <circle r="5" fill="#22d3ee" filter="url(#glow)">
                      <animateMotion dur="7s" repeatCount="indefinite" path="M 520 140 Q 640 180, 780 220" />
                    </circle>
                    <circle r="4" fill="#60a5fa" filter="url(#glow)">
                      <animateMotion dur="9s" repeatCount="indefinite" path="M 220 180 Q 360 100, 520 140 Q 640 180, 780 220" />
                    </circle>
                  </>
                )}
              </svg>
            </div>

            {/* Glowing nodes on top of SVG Map */}
            <div className="absolute inset-0 pointer-events-none">
              {/* North America node */}
              <div className="absolute top-[36%] left-[22%] flex flex-col items-center">
                <span className="h-3 w-3 rounded-full bg-primary-600 animate-ping absolute" />
                <span className="h-3 w-3 rounded-full bg-primary-600 border border-white" />
                <span className="text-[10px] font-extrabold text-primary-950 bg-white/95 px-1.5 py-0.5 rounded-sm border border-gray-100 mt-1 shadow-xs">JFK Hub</span>
              </div>
              
              {/* Europe London node */}
              <div className="absolute top-[28%] left-[52%] flex flex-col items-center">
                <span className="h-3 w-3 rounded-full bg-secondary-500 animate-ping absolute" />
                <span className="h-3 w-3 rounded-full bg-secondary-500 border border-white" />
                <span className="text-[10px] font-extrabold text-primary-950 bg-white/95 px-1.5 py-0.5 rounded-sm border border-gray-100 mt-1 shadow-xs">LHR Hub</span>
              </div>

              {/* Asia Mumbai/Shanghai node */}
              <div className="absolute top-[44%] left-[78%] flex flex-col items-center">
                <span className="h-3 w-3 rounded-full bg-accent-500 animate-ping absolute" />
                <span className="h-3 w-3 rounded-full bg-accent-500 border border-white" />
                <span className="text-[10px] font-extrabold text-primary-950 bg-white/95 px-1.5 py-0.5 rounded-sm border border-gray-100 mt-1 shadow-xs">BOM Hub</span>
              </div>
            </div>

            {/* Float Cards (Top Left & Bottom Right) */}
            <div className="relative z-10 w-full flex justify-between p-2">
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="p-3 bg-white/95 rounded-xl border border-gray-100/80 shadow-lg text-left flex items-center gap-3 max-w-xs"
              >
                <div className="h-8 w-8 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600 shrink-0">
                  <Plane className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-gray-400 uppercase">Express Air Freight</p>
                  <p className="text-xs font-bold text-primary-950">NY (JFK) &rarr; London (LHR)</p>
                  <p className="text-[10px] font-semibold text-emerald-600">Transit: 9 hrs (On Time)</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03 }}
                className="p-3 bg-white/95 rounded-xl border border-gray-100/80 shadow-lg text-left flex items-center gap-3 max-w-xs self-end"
              >
                <div className="h-8 w-8 rounded-lg bg-cyan-50 flex items-center justify-center text-cyan-600 shrink-0">
                  <Ship className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-gray-400 uppercase">Ocean Freight</p>
                  <p className="text-xs font-bold text-primary-950">Shanghai &rarr; Rotterdam</p>
                  <p className="text-[10px] font-semibold text-amber-600">Transit: 14 Days (In Customs)</p>
                </div>
              </motion.div>
            </div>
            
            {/* Live tracking simulation panel */}
            <motion.div
              animate={{ borderColor: ['rgba(255,255,255,0.08)', 'rgba(37,99,235,0.35)', 'rgba(255,255,255,0.08)'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 p-4 rounded-2xl text-left shadow-lg flex items-center justify-between"
              style={{ background: 'rgba(3,7,24,0.80)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <div>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Active Container Booking</span>
                  <p className="text-xs font-bold text-white">CN-9821-AWB &bull; Maersk Line</p>
                </div>
              </div>
              <Link to="/login?demo=true">
                <button className="text-[10px] font-bold text-white hover:text-primary-300 flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/20 transition-all cursor-pointer">
                  Manage <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </Link>
            </motion.div>
          </motion.div>
          </motion.div>
        </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          SCROLL-OVER SECTIONS
          These slide over the sticky hero as user scrolls
      ══════════════════════════════════════════════ */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          background: 'white',
          borderRadius: '28px 28px 0 0',
          boxShadow: '0 -12px 60px rgba(0,0,0,0.18)',
          marginTop: '-28px',         /* pulls up slightly over hero bottom */
          paddingTop: 8,
        }}
      >

      {/* Feature Section (Solutions) */}
      <section id="solutions" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">Features Overview</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-primary-950 tracking-tight">
            Logistics Infrastructure built for Scales
          </h2>
          <p className="text-sm text-gray-500 max-w-xl font-medium">
            Avoid carrier lock-in, automated compliance audits, and pre-funded wallets to streamline customs clearance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {valueProps.map((prop, idx) => (
            <Card key={idx} isHoverable={true} className="text-left flex flex-col gap-4">
              <div className="h-12 w-12 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600">
                <prop.icon className="h-6 w-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-primary-950">{prop.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">{prop.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Statistics Section (Counters) */}
      <section className="bg-primary-950 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-to-b from-primary-900/30 to-primary-950 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col gap-2 text-center md:text-left">
              <span className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
                {stat.count}
              </span>
              <span className="text-sm font-bold text-primary-200">{stat.label}</span>
              <span className="text-xs text-gray-400 font-medium">{stat.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Callout CTA */}
      <section id="pricing" className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="flex flex-col items-center gap-6">
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-primary-950 tracking-tight max-w-2xl leading-tight">
            Ready to Streamline Your International Logistics?
          </h2>
          <p className="text-sm text-gray-500 font-medium leading-relaxed max-w-lg">
            Create an enterprise sandbox profile in minutes or contact our operations desk for a tailored SLA quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-primary-500/20">
                Create Free Profile <ArrowRight className="h-4.5 w-4.5 ml-1" />
              </Button>
            </Link>
            <Link to="/login?demo=true">
              <Button size="lg" variant="glass" className="w-full sm:w-auto">
                Explore Demo Console
              </Button>
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 mt-4 text-xs font-semibold text-gray-400">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Pay-as-you-go credit</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Cancel anytime</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Pre-vetted carriers</span>
          </div>
        </div>
      </section>

      </div>{/* end scroll-over container */}
    </div>
  );
};
