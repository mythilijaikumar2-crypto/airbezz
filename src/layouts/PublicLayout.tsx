import React, { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu, X, ArrowRight, ShieldCheck, Globe, HelpCircle,
  Home, Lightbulb, Sparkles, Network, Tag, ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import logoImg from '@/assets/logo1.png';

const menuItems = [
  { label: 'Home',           to: '/',          icon: Home },
  { label: 'Solutions',      to: '/solutions', icon: Lightbulb },
  { label: 'Features',       to: '/features',  icon: Sparkles },
  { label: 'Carrier Network',to: '/network',   icon: Network },
  { label: 'Pricing',        to: '/pricing',   icon: Tag },
];

export const PublicLayout: React.FC = () => {
  const [isOpen, setIsOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location                = useLocation();
  const navigate                = useNavigate();

  /* ── Scroll detection ──────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Close drawer on route change ─────────────────── */
  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* ════════════════════════════════════════════════
          UNIQUE NAVBAR
      ════════════════════════════════════════════════ */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)',
          background: scrolled
            ? 'rgba(255,255,255,0.88)'
            : 'rgba(255,255,255,0.65)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: scrolled
            ? '1px solid rgba(37,99,235,0.10)'
            : '1px solid rgba(37,99,235,0.05)',
          boxShadow: scrolled
            ? '0 4px 32px rgba(37,99,235,0.08)'
            : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">

          {/* ── Logo ───────────────────────────────────── */}
          <Link to="/" className="flex items-center shrink-0">
            <motion.img
              src={logoImg}
              alt="AIRBEZZ Logo"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400 }}
              style={{
                height: 52,
                width: 'auto',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </Link>

          {/* ── Desktop pill nav ───────────────────────── */}
          <nav
            className="hidden md:flex items-center"
            style={{
              background: 'rgba(241,245,249,0.7)',
              border: '1px solid rgba(226,232,240,0.8)',
              borderRadius: 999,
              padding: '5px 6px',
              gap: 2,
            }}
          >
            {menuItems.map((item) => {
              const active = isActive(item.to);
              const Icon = item.icon;
              return (
                <Link key={item.label} to={item.to} style={{ position: 'relative', textDecoration: 'none' }}>
                  {active && (
                    <motion.div
                      layoutId="nav-pill"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 999,
                        background: 'linear-gradient(135deg,#2563eb 0%,#7c3aed 100%)',
                        boxShadow: '0 4px 14px rgba(37,99,235,0.30)',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '7px 14px',
                      borderRadius: 999,
                      fontSize: 13.5,
                      fontWeight: active ? 700 : 500,
                      color: active ? '#ffffff' : '#475569',
                      transition: 'color 0.2s',
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.color = '#1d4ed8'; }}
                    onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.color = '#475569'; }}
                  >
                    <Icon size={13} />
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* ── Desktop CTAs ───────────────────────────── */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: '8px 18px',
                  borderRadius: 999,
                  border: '1.5px solid #e2e8f0',
                  background: 'white',
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: '#334155',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s,box-shadow 0.2s',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = '#2563eb';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 3px rgba(37,99,235,0.10)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                Sign In
              </motion.button>
            </Link>
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 8px 24px rgba(37,99,235,0.30)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '8px 20px',
                  borderRadius: 999,
                  border: 'none',
                  background: 'linear-gradient(135deg,#2563eb 0%,#7c3aed 100%)',
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: 'white',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(37,99,235,0.25)',
                  transition: 'box-shadow 0.2s',
                }}
              >
                Get Started
                <ArrowRight size={14} />
              </motion.button>
            </Link>
          </div>

          {/* ── Mobile hamburger ───────────────────────── */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsOpen(v => !v)}
            className="md:hidden"
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              border: '1.5px solid #e2e8f0',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isOpen ? (
                <motion.div key="close"
                  initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
                  <X size={20} color="#1e293b" />
                </motion.div>
              ) : (
                <motion.div key="open"
                  initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
                  <Menu size={20} color="#1e293b" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

        </div>
      </header>

      {/* ════════════════════════════════════════════════
          MOBILE SLIDE-DOWN DRAWER
      ════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                top: 72,
                background: 'rgba(15,23,42,0.35)',
                backdropFilter: 'blur(4px)',
                zIndex: 40,
              }}
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              style={{
                position: 'fixed',
                top: 80,
                left: 12,
                right: 12,
                zIndex: 50,
                borderRadius: 20,
                background: 'rgba(255,255,255,0.96)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(37,99,235,0.10)',
                boxShadow: '0 20px 60px rgba(15,23,42,0.18)',
                padding: '16px 12px 20px',
                overflow: 'hidden',
              }}
            >
              {/* Header accent bar */}
              <div style={{
                height: 3,
                borderRadius: 999,
                background: 'linear-gradient(90deg,#2563eb,#7c3aed,#06b6d4)',
                marginBottom: 16,
                marginLeft: 8,
                marginRight: 8,
              }} />

              {/* Nav links */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {menuItems.map((item, i) => {
                  const active = isActive(item.to);
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.055, type: 'spring', stiffness: 350, damping: 28 }}
                    >
                      <Link
                        to={item.to}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '12px 16px',
                          borderRadius: 14,
                          background: active
                            ? 'linear-gradient(135deg,rgba(37,99,235,0.10) 0%,rgba(124,58,237,0.10) 100%)'
                            : 'transparent',
                          textDecoration: 'none',
                          transition: 'background 0.15s',
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span style={{
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            background: active
                              ? 'linear-gradient(135deg,#2563eb 0%,#7c3aed 100%)'
                              : '#f1f5f9',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}>
                            <Icon size={16} color={active ? '#fff' : '#64748b'} />
                          </span>
                          <span style={{
                            fontSize: 15,
                            fontWeight: active ? 700 : 500,
                            color: active ? '#1d4ed8' : '#1e293b',
                          }}>
                            {item.label}
                          </span>
                        </span>
                        <ChevronRight size={15} color={active ? '#2563eb' : '#94a3b8'} />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Divider */}
              <div style={{ height: 1, background: '#f1f5f9', margin: '14px 8px' }} />

              {/* CTAs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '0 4px' }}>
                <Link to="/login" style={{ textDecoration: 'none' }}>
                  <button style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: 14,
                    border: '1.5px solid #e2e8f0',
                    background: 'white',
                    fontSize: 14.5,
                    fontWeight: 600,
                    color: '#334155',
                    cursor: 'pointer',
                  }}>
                    Sign In
                  </button>
                </Link>
                <Link to="/register" style={{ textDecoration: 'none' }}>
                  <button style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: 14,
                    border: 'none',
                    background: 'linear-gradient(135deg,#2563eb 0%,#7c3aed 100%)',
                    fontSize: 14.5,
                    fontWeight: 700,
                    color: 'white',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(37,99,235,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}>
                    Get Started <ArrowRight size={15} />
                  </button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Page Content ─────────────────────────────── */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ════════════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════════════ */}
      <footer className="border-t border-gray-100 bg-gray-50/50 py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center">
              <img
                src={logoImg}
                alt="AIRBEZZ Logo"
                style={{ height: 48, width: 'auto', objectFit: 'contain' }}
              />
            </Link>
            <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
              AI-Powered Cross-Border Logistics and Shipping Aggregator for Enterprise Merchants.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm text-gray-800 uppercase tracking-wider mb-4">Product</h4>
            <ul className="flex flex-col gap-3">
              <li><Link to="/features" className="text-sm text-gray-500 hover:text-primary-600">Rate Calculator</Link></li>
              <li><Link to="/network"  className="text-sm text-gray-500 hover:text-primary-600">Carrier Analytics</Link></li>
              <li><Link to="/features" className="text-sm text-gray-500 hover:text-primary-600">Customs Clearance</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm text-gray-800 uppercase tracking-wider mb-4">Enterprise</h4>
            <ul className="flex flex-col gap-3">
              <li><span className="text-sm text-gray-500 flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-500" /> ISO 27001 Certified</span></li>
              <li><span className="text-sm text-gray-500 flex items-center gap-1.5"><Globe className="h-4 w-4 text-sky-500" /> Multi-Currency Settlement</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm text-gray-800 uppercase tracking-wider mb-4">Support</h4>
            <ul className="flex flex-col gap-3">
              <li><Link to="/login?demo=true" className="text-sm text-gray-500 hover:text-primary-600">Merchant Helpdesk</Link></li>
              <li><span className="text-sm text-gray-500 flex items-center gap-1.5"><HelpCircle className="h-4 w-4 text-gray-400" /> 24/7 SLA Hotline</span></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 border-t border-gray-100 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">&copy; 2026 AIRBEZZ EXPRESS PRIVATE LIMITED. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="text-xs text-gray-400 cursor-pointer hover:text-primary-600">Privacy Policy</span>
            <span className="text-xs text-gray-400 cursor-pointer hover:text-primary-600">Terms of Service</span>
            <span className="text-xs text-gray-400 cursor-pointer hover:text-primary-600">SLA Agreement</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
