import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { PlaneTakeoff, Globe, Compass, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-gray-50">
      {/* Visual side panel (visible on large screen) */}
      <div className="hidden lg:flex lg:col-span-5 relative bg-primary-950 flex-col justify-between p-12 overflow-hidden select-none">
        
        {/* Glow orbs & flight animation lines */}
        <div className="absolute inset-0 bg-radial-to-b from-primary-900/50 to-primary-950 pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 h-72 w-72 bg-primary-500/10 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 bg-secondary-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="z-10 flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-linear-to-tr from-primary-500 to-secondary-500 flex items-center justify-center text-white shadow-md">
            <PlaneTakeoff className="h-4.5 w-4.5 rotate-45" />
          </div>
          <span className="font-heading font-extrabold text-xl tracking-tight text-white">
            AIR<span className="text-secondary-400">BEEZ</span>
          </span>
        </div>

        {/* Informative visual statements */}
        <div className="z-10 flex flex-col gap-6 max-w-sm">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-heading font-bold text-white tracking-tight leading-tight"
          >
            The Intelligent Gateway to Global Freight.
          </motion.h2>
          
          <div className="flex flex-col gap-4 text-gray-400">
            <div className="flex items-center gap-3">
              <Globe className="h-5 w-5 text-accent-500 shrink-0" />
              <p className="text-sm">Instant cross-border quotes from 20+ top international carriers.</p>
            </div>
            <div className="flex items-center gap-3">
              <Compass className="h-5 w-5 text-secondary-400 shrink-0" />
              <p className="text-sm">Automated customs paperwork and compliance validations.</p>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-emerald-400 shrink-0" />
              <p className="text-sm">Pre-funded wallet integrations with multi-currency settlements.</p>
            </div>
          </div>
        </div>

        <div className="z-10 flex items-center justify-between text-xs text-gray-500">
          <span>&copy; 2026 AIRBEEZ</span>
          <span>Security Certified ISO 27001</span>
        </div>
      </div>

      {/* Form side panel */}
      <div className="lg:col-span-7 flex items-center justify-center p-8 bg-white md:bg-gray-50/50">
        <div className="w-full max-w-md">
          {/* Logo visible on small screens */}
          <div className="flex justify-center mb-8 lg:hidden">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-xl bg-linear-to-tr from-primary-600 to-secondary-500 flex items-center justify-center text-white shadow-md">
                <PlaneTakeoff className="h-5 w-5 rotate-45" />
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-tight text-primary-950">
                AIR<span className="gradient-text">BEEZ</span>
              </span>
            </Link>
          </div>

          {/* Form Outlet */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};
