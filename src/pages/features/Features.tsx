import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  TrendingUp,
  Globe2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

/* ─────────────────────────────────────────────
   Animation Helpers
───────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

/* ─────────────────────────────────────────────
   SVG Illustrations (Inline, unique per feature)
───────────────────────────────────────────── */

const TrackingIllustration = () => (
  <svg viewBox="0 0 120 80" className="w-full h-full" fill="none">
    {/* Map background */}
    <rect width="120" height="80" rx="8" fill="#eff6ff" />
    <path d="M10 60 Q30 20 60 35 Q90 50 110 20" stroke="#bfdbfe" strokeWidth="1.5" strokeDasharray="3 3" />
    {/* Route path animated */}
    <motion.path
      d="M10 60 Q30 20 60 35 Q90 50 110 20"
      stroke="#2563eb"
      strokeWidth="2"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    />
    {/* Origin dot */}
    <circle cx="10" cy="60" r="4" fill="#2563eb" />
    <motion.circle
      cx="10"
      cy="60"
      r="7"
      fill="#2563eb"
      opacity="0.2"
      animate={{ scale: [1, 1.6, 1], opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    />
    {/* Waypoint */}
    <circle cx="60" cy="35" r="3" fill="#8b5cf6" />
    {/* Destination */}
    <circle cx="110" cy="20" r="4" fill="#06b6d4" />
    <motion.circle
      cx="110"
      cy="20"
      r="7"
      fill="#06b6d4"
      opacity="0.2"
      animate={{ scale: [1, 1.6, 1], opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
    />
    {/* Moving plane */}
    <motion.ellipse
      animate={{
        cx: [10, 30, 60, 90, 110, 10],
        cy: [60, 20, 35, 50, 20, 60],
        rotate: [-30, -10, 15, -10, -30, -30]
      }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      rx="5"
      ry="3"
      fill="#8b5cf6"
      opacity="0.9"
    />
    {/* Grid dots */}
    {[20, 40, 60, 80, 100].map(x =>
      [15, 35, 55, 70].map(y => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.8" fill="#bfdbfe" opacity="0.6" />
      ))
    )}
    {/* Label chips */}
    <rect x="1" y="52" width="22" height="10" rx="3" fill="white" />
    <text x="4" y="59.5" fontSize="5" fontWeight="700" fill="#1d4ed8">Mumbai</text>
    <rect x="98" y="12" width="22" height="10" rx="3" fill="white" />
    <text x="101" y="19.5" fontSize="5" fontWeight="700" fill="#0e7490">London</text>
  </svg>
);

const CODIllustration = () => (
  <svg viewBox="0 0 120 80" className="w-full h-full" fill="none">
    <rect width="120" height="80" rx="8" fill="#f5f3ff" />
    {/* Wallet */}
    <rect x="25" y="20" width="70" height="45" rx="6" fill="white" stroke="#c4b5fd" strokeWidth="1.5" />
    <rect x="25" y="30" width="70" height="10" fill="#8b5cf6" opacity="0.15" />
    {/* Cards inside */}
    <motion.rect
      x="32"
      y="38"
      width="30"
      height="18"
      rx="3"
      fill="#ede9fe"
      stroke="#a78bfa"
      strokeWidth="1"
      animate={{ y: [38, 30, 38] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    />
    <rect x="35" y="42" width="18" height="3" rx="1.5" fill="#7c3aed" opacity="0.5" />
    <rect x="35" y="47" width="12" height="3" rx="1.5" fill="#7c3aed" opacity="0.3" />
    {/* Coins */}
    <motion.g
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <circle cx="88" cy="48" r="8" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.5" />
      <circle cx="88" cy="48" r="5" fill="#fcd34d" />
      <text x="85.5" y="51" fontSize="6" fontWeight="800" fill="#92400e">₹</text>
    </motion.g>
    {/* Arrow flow */}
    <motion.path
      d="M72 47 L80 47"
      stroke="#7c3aed"
      strokeWidth="1.5"
      strokeDasharray="2 2"
      animate={{ strokeDashoffset: [0, -10] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
    />
    {/* Check */}
    <motion.g
      animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "95px 22px" }}
    >
      <circle cx="95" cy="22" r="8" fill="#d1fae5" />
      <path d="M91 22 L94 25 L99 19" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" />
    </motion.g>
    <defs>
      <marker id="arr" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto">
        <path d="M0 0 L4 2 L0 4Z" fill="#7c3aed" />
      </marker>
    </defs>
  </svg>
);

const ReturnsIllustration = () => (
  <svg viewBox="0 0 120 80" className="w-full h-full" fill="none">
    <rect width="120" height="80" rx="8" fill="#fef9ee" />
    {/* Box */}
    <motion.g
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <rect x="45" y="25" width="30" height="28" rx="4" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.5" />
      <line x1="45" y1="35" x2="75" y2="35" stroke="#f59e0b" strokeWidth="1" />
      <line x1="60" y1="25" x2="60" y2="35" stroke="#f59e0b" strokeWidth="1" />
    </motion.g>
    {/* Return arrow circular */}
    <motion.path
      d="M35 55 Q20 40 35 25"
      stroke="#f59e0b"
      strokeWidth="2"
      strokeDasharray="3 2"
      strokeLinecap="round"
      animate={{ strokeDashoffset: [0, -12] }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
    />
    <motion.path
      d="M85 55 Q100 40 85 25"
      stroke="#f59e0b"
      strokeWidth="2"
      strokeDasharray="3 2"
      strokeLinecap="round"
      animate={{ strokeDashoffset: [0, 12] }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
    />
    {/* Arrow heads */}
    <path d="M32 54 L35 58 L38 54" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M82 54 L85 58 L88 54" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
    {/* RTO badge */}
    <motion.g
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "60px 67px" }}
    >
      <rect x="48" y="62" width="24" height="10" rx="4" fill="#fef3c7" stroke="#fbbf24" strokeWidth="1" />
      <text x="50" y="69.5" fontSize="5.5" fontWeight="700" fill="#92400e">RTO Auto</text>
    </motion.g>
  </svg>
);

const NDRIllustration = () => (
  <svg viewBox="0 0 120 80" className="w-full h-full" fill="none">
    <rect width="120" height="80" rx="8" fill="#fef2f2" />
    {/* Bell */}
    <motion.g
      style={{ transformOrigin: "60px 10px" }}
      animate={{ rotate: [-10, 10, -10] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d="M60 12 Q60 10 60 10" stroke="#ef4444" strokeWidth="1.5" />
      <path d="M52 30 Q52 20 60 18 Q68 20 68 30 L70 42 L50 42 Z" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.5" />
      <path d="M50 42 Q55 48 65 48 Q75 48 70 42" fill="#fee2e2" stroke="#ef4444" strokeWidth="1.5" />
      <circle cx="60" cy="49" r="3" fill="#ef4444" />
    </motion.g>
    {/* Waves */}
    <motion.path
      d="M42 22 Q38 26 42 30"
      stroke="#f87171"
      strokeWidth="1.5"
      strokeLinecap="round"
      animate={{ opacity: [0.3, 1, 0.3], scale: [0.95, 1.05, 0.95] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.path
      d="M38 18 Q32 24 38 32"
      stroke="#fca5a5"
      strokeWidth="1.5"
      strokeLinecap="round"
      animate={{ opacity: [0.2, 1, 0.2] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
    />
    <motion.path
      d="M78 22 Q82 26 78 30"
      stroke="#f87171"
      strokeWidth="1.5"
      strokeLinecap="round"
      animate={{ opacity: [0.3, 1, 0.3], scale: [0.95, 1.05, 0.95] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.path
      d="M82 18 Q88 24 82 32"
      stroke="#fca5a5"
      strokeWidth="1.5"
      strokeLinecap="round"
      animate={{ opacity: [0.2, 1, 0.2] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
    />
    {/* Action chips */}
    <rect x="15" y="56" width="28" height="12" rx="4" fill="#fef2f2" stroke="#f87171" strokeWidth="1" />
    <text x="17.5" y="64" fontSize="5" fontWeight="700" fill="#b91c1c">Re-attempt</text>
    <rect x="50" y="56" width="20" height="12" rx="4" fill="#f0fdf4" stroke="#86efac" strokeWidth="1" />
    <text x="53.5" y="64" fontSize="5" fontWeight="700" fill="#166534">Resolve</text>
    <rect x="78" y="56" width="26" height="12" rx="4" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1" />
    <text x="81" y="64" fontSize="5" fontWeight="700" fill="#92400e">RTO Init</text>
  </svg>
);

const WeightIllustration = () => (
  <svg viewBox="0 0 120 80" className="w-full h-full" fill="none">
    <rect width="120" height="80" rx="8" fill="#f0fdf4" />
    <motion.g
      style={{ transformOrigin: "60px 15px" }}
      animate={{ rotate: [-2.5, 2.5, -2.5] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Scale beam */}
      <line x1="60" y1="15" x2="60" y2="45" stroke="#16a34a" strokeWidth="2" />
      <circle cx="60" cy="13" r="4" fill="#16a34a" />
      <line x1="30" y1="30" x2="90" y2="30" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
      {/* Left pan - heavier */}
      <path d="M22 30 Q18 48 40 52 Q52 54 48 30" fill="#dcfce7" stroke="#22c55e" strokeWidth="1.5" />
      <text x="27" y="46" fontSize="7" fontWeight="800" fill="#15803d">2.4</text>
      <text x="26" y="52.5" fontSize="4" fill="#4ade80">kg claimed</text>
      {/* Right pan */}
      <path d="M72 30 Q70 44 82 48 Q98 50 98 30" fill="#fef9c3" stroke="#eab308" strokeWidth="1.5" />
      <text x="79" y="43" fontSize="7" fontWeight="800" fill="#854d0e">3.1</text>
      <text x="77" y="49.5" fontSize="4" fill="#ca8a04">kg charged</text>
    </motion.g>
    {/* Dispute badge */}
    <motion.g
      animate={{ scale: [1, 1.06, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "60px 66px" }}
    >
      <rect x="44" y="60" width="32" height="12" rx="4" fill="#fff7ed" stroke="#fb923c" strokeWidth="1" />
      <text x="48" y="68" fontSize="5.5" fontWeight="700" fill="#c2410c">Dispute Filed</text>
    </motion.g>
    {/* VS badge */}
    <circle cx="60" cy="34" r="5" fill="white" stroke="#16a34a" strokeWidth="1" />
    <text x="57" y="37" fontSize="5" fontWeight="800" fill="#15803d">VS</text>
  </svg>
);

const InvoiceIllustration = () => (
  <svg viewBox="0 0 120 80" className="w-full h-full" fill="none">
    <rect width="120" height="80" rx="8" fill="#f0f9ff" />
    {/* Document */}
    <motion.g
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <rect x="30" y="8" width="60" height="64" rx="5" fill="white" stroke="#bae6fd" strokeWidth="1.5" />
      {/* Header */}
      <rect x="30" y="8" width="60" height="14" rx="5" fill="#0ea5e9" />
      <rect x="30" y="16" width="60" height="6" fill="#0ea5e9" />
      <text x="44" y="18.5" fontSize="5.5" fontWeight="700" fill="white">TAX INVOICE</text>
      {/* Line items */}
      <line x1="36" y1="30" x2="84" y2="30" stroke="#e0f2fe" strokeWidth="1" />
      <rect x="36" y="33" width="25" height="3" rx="1.5" fill="#bae6fd" />
      <rect x="68" y="33" width="10" height="3" rx="1.5" fill="#7dd3fc" />
      <line x1="36" y1="40" x2="84" y2="40" stroke="#e0f2fe" strokeWidth="1" />
      <rect x="36" y="43" width="20" height="3" rx="1.5" fill="#bae6fd" />
      <rect x="68" y="43" width="10" height="3" rx="1.5" fill="#7dd3fc" />
      <line x1="36" y1="50" x2="84" y2="50" stroke="#bae6fd" strokeWidth="1.5" />
      {/* GST total */}
      <rect x="54" y="53" width="24" height="8" rx="3" fill="#e0f2fe" />
      <text x="56" y="59" fontSize="5" fontWeight="700" fill="#0369a1">GST: 18%</text>
    </motion.g>
    {/* Check stamp */}
    <motion.g
      initial={{ scale: 2, opacity: 0 }}
      animate={{ scale: [2, 1, 1, 2], opacity: [0, 0.9, 0.9, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeOut" }}
      style={{ transformOrigin: "90px 18px" }}
    >
      <circle cx="90" cy="18" r="10" fill="#d1fae5" opacity="0.9" />
      <path d="M86 18 L89 21 L94 14" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
    </motion.g>
  </svg>
);

const RateEngineIllustration = () => (
  <svg viewBox="0 0 120 80" className="w-full h-full" fill="none">
    <rect width="120" height="80" rx="8" fill="#faf5ff" />
    {/* Cards comparison */}
    <rect x="8" y="18" width="32" height="44" rx="5" fill="white" stroke="#c4b5fd" strokeWidth="1.5" />
    <rect x="8" y="18" width="32" height="10" rx="5" fill="#7c3aed" />
    <rect x="8" y="24" width="32" height="4" fill="#7c3aed" />
    <text x="10" y="25.5" fontSize="4.5" fontWeight="700" fill="white">DHL</text>
    <text x="10" y="35" fontSize="5.5" fontWeight="800" fill="#5b21b6">₹450</text>
    <rect x="12" y="40" width="22" height="3" rx="1.5" fill="#ede9fe" />
    <rect x="12" y="46" width="16" height="3" rx="1.5" fill="#ede9fe" />
    <rect x="12" y="52" width="19" height="3" rx="1.5" fill="#ede9fe" />
    {/* Best pick badge */}
    <motion.g
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <rect x="44" y="12" width="32" height="54" rx="5" fill="white" stroke="#2563eb" strokeWidth="2" />
      <rect x="44" y="12" width="32" height="12" rx="5" fill="#2563eb" />
      <rect x="44" y="20" width="32" height="4" fill="#2563eb" />
      <text x="47" y="20.5" fontSize="4" fontWeight="700" fill="white">AIRBEZZ BEST</text>
      <text x="47" y="31" fontSize="6" fontWeight="800" fill="#1d4ed8">₹312</text>
      <circle cx="70" cy="14" r="4" fill="#fde68a" />
      <text x="67.5" y="16.5" fontSize="5" fill="#78350f">★</text>
      <rect x="48" y="36" width="22" height="3" rx="1.5" fill="#bfdbfe" />
      <rect x="48" y="42" width="18" height="3" rx="1.5" fill="#bfdbfe" />
      <rect x="48" y="48" width="20" height="3" rx="1.5" fill="#bfdbfe" />
    </motion.g>
    {/* 3rd card */}
    <rect x="80" y="20" width="32" height="40" rx="5" fill="white" stroke="#e2e8f0" strokeWidth="1.5" />
    <rect x="80" y="20" width="32" height="10" rx="5" fill="#94a3b8" />
    <rect x="80" y="26" width="32" height="4" fill="#94a3b8" />
    <text x="82" y="27" fontSize="4.5" fontWeight="700" fill="white">FedEx</text>
    <text x="82" y="37" fontSize="5.5" fontWeight="800" fill="#475569">₹580</text>
    {/* Savings chip */}
    <motion.g
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "60px 70px" }}
    >
      <rect x="30" y="65" width="60" height="10" rx="4" fill="#d1fae5" stroke="#6ee7b7" strokeWidth="1" />
      <text x="38" y="72" fontSize="5" fontWeight="700" fill="#065f46">Save 31% with AI routing</text>
    </motion.g>
  </svg>
);

const CustomsIllustration = () => (
  <svg viewBox="0 0 120 80" className="w-full h-full" fill="none">
    <rect width="120" height="80" rx="8" fill="#ecfdf5" />
    {/* Globe */}
    <circle cx="50" cy="38" r="26" fill="#d1fae5" stroke="#6ee7b7" strokeWidth="1.5" />
    <motion.ellipse
      cx="50"
      cy="38"
      rx="12"
      ry="26"
      fill="none"
      stroke="#34d399"
      strokeWidth="1"
      strokeDasharray="2 2"
      animate={{ strokeDashoffset: [0, -10] }}
      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
    />
    <line x1="24" y1="38" x2="76" y2="38" stroke="#34d399" strokeWidth="1" />
    <line x1="30" y1="24" x2="70" y2="24" stroke="#34d399" strokeWidth="0.8" strokeDasharray="2 2" />
    <line x1="30" y1="52" x2="70" y2="52" stroke="#34d399" strokeWidth="0.8" strokeDasharray="2 2" />
    {/* Stamp */}
    <motion.g
      animate={{ scale: [1, 1.05, 1], rotate: [0, -1, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "92px 36px" }}
    >
      <rect x="74" y="22" width="36" height="28" rx="4" fill="white" stroke="#059669" strokeWidth="2" />
      <text x="78" y="32" fontSize="5" fontWeight="700" fill="#065f46">CUSTOMS</text>
      <text x="76" y="39" fontSize="4.5" fontWeight="600" fill="#059669">CLEARED ✓</text>
    </motion.g>
    <rect x="76" y="42" width="30" height="5" rx="2" fill="#dcfce7" />
    {/* HS code badge */}
    <rect x="74" y="55" width="36" height="14" rx="4" fill="#f0fdf4" stroke="#a7f3d0" strokeWidth="1" />
    <text x="76.5" y="62" fontSize="4" fill="#047857">HS Code:</text>
    <text x="76.5" y="68" fontSize="5" fontWeight="700" fill="#064e3b">8517.13.00</text>
    {/* Location pin */}
    <motion.g
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <circle cx="50" cy="15" r="4" fill="#059669" />
      <path d="M50 19 L47 25 L53 25 Z" fill="#059669" />
    </motion.g>
  </svg>
);

const APIIllustration = () => (
  <svg viewBox="0 0 120 80" className="w-full h-full" fill="none">
    <rect width="120" height="80" rx="8" fill="#030712" />
    {/* Terminal header */}
    <rect x="8" y="8" width="104" height="64" rx="6" fill="#0f172a" />
    <circle cx="18" cy="17" r="3" fill="#ef4444" />
    <circle cx="27" cy="17" r="3" fill="#f59e0b" />
    <circle cx="36" cy="17" r="3" fill="#22c55e" />
    <line x1="8" y1="24" x2="112" y2="24" stroke="#1e293b" strokeWidth="1" />
    {/* Code lines */}
    <text x="14" y="34" fontSize="5" fontFamily="monospace" fill="#7c3aed">POST</text>
    <text x="34" y="34" fontSize="5" fontFamily="monospace" fill="#38bdf8">/api/v2/shipments</text>
    <text x="14" y="42" fontSize="4.5" fontFamily="monospace" fill="#64748b">Authorization:</text>
    <text x="14" y="42" fontSize="4.5" fontFamily="monospace" fill="#34d399" dx="52">Bearer sk_live_***</text>
    <rect x="14" y="47" width="92" height="1" fill="#1e293b" />
    {/* Response */}
    <text x="14" y="54" fontSize="4.5" fontFamily="monospace" fill="#64748b">{'{'}</text>
    <text x="18" y="59" fontSize="4.5" fontFamily="monospace" fill="#f472b6">"shipment_id":</text>
    <text x="18" y="59" fontSize="4.5" fontFamily="monospace" fill="#fde68a" dx="52">"SHP-9821"</text>
    <text x="18" y="64" fontSize="4.5" fontFamily="monospace" fill="#f472b6">"status":</text>
    <text x="18" y="64" fontSize="4.5" fontFamily="monospace" fill="#4ade80" dx="35">"booked" ✓</text>
    <text x="14" y="69" fontSize="4.5" fontFamily="monospace" fill="#64748b">{'}'}</text>
    {/* Cursor blink */}
    <motion.rect
      x="100"
      y="65"
      width="5"
      height="6"
      rx="1"
      fill="#2563eb"
      animate={{ opacity: [1, 0, 1] }}
      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
    />
  </svg>
);

/* ─────────────────────────────────────────────
   Feature Data
───────────────────────────────────────────── */
const features = [
  {
    id: 'tracking',
    tag: 'Live Operations',
    title: 'Smart Shipment Tracking',
    desc: 'Real-time GPS tracking across 25+ carriers in one unified live map. Sub-second webhook pushes with automatic exception alerts.',
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    tagColor: 'text-blue-700 bg-blue-50',
    Illustration: TrackingIllustration,
    bullets: ['Live multi-carrier map', 'Exception auto-alerts', 'ETA re-prediction AI'],
  },
  {
    id: 'cod',
    tag: 'Cash Flow',
    title: 'COD Remittance Engine',
    desc: 'Automate cash-on-delivery collection, reconciliation, and settlement cycles. View remittance status per courier with wallet top-up triggers.',
    color: 'from-violet-500 to-violet-600',
    bg: 'bg-violet-50',
    border: 'border-violet-100',
    tagColor: 'text-violet-700 bg-violet-50',
    Illustration: CODIllustration,
    bullets: ['Auto-reconciliation', 'Wallet settlement', 'COD fraud detection'],
  },
  {
    id: 'returns',
    tag: 'Reverse Logistics',
    title: 'Returns & RTO Management',
    desc: 'Streamline customer returns, route-to-origin (RTO) shipments, and QC inspections from a centralized dashboard with configurable workflows.',
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    tagColor: 'text-amber-700 bg-amber-50',
    Illustration: ReturnsIllustration,
    bullets: ['Automated RTO routing', 'QC inspection flow', 'Return analytics'],
  },
  {
    id: 'ndr',
    tag: 'Delivery Excellence',
    title: 'NDR Actionable Alerts',
    desc: 'Convert failed deliveries into successful ones. AI-prioritized retry scheduling, customer communication logs, and bulk escalation tools.',
    color: 'from-rose-500 to-red-500',
    bg: 'bg-rose-50',
    border: 'border-rose-100',
    tagColor: 'text-rose-700 bg-rose-50',
    Illustration: NDRIllustration,
    bullets: ['AI retry scheduling', 'Contact log history', 'Bulk escalation'],
  },
  {
    id: 'weight',
    tag: 'Cost Recovery',
    title: 'Weight Dispute Automation',
    desc: 'Automatically detect courier overcharges by comparing declared vs. billed weights. File disputes with one click and track resolution status.',
    color: 'from-emerald-500 to-green-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    tagColor: 'text-emerald-700 bg-emerald-50',
    Illustration: WeightIllustration,
    bullets: ['Auto discrepancy scan', 'Evidence upload portal', 'Resolution tracker'],
  },
  {
    id: 'invoices',
    tag: 'Compliance',
    title: 'Invoices & GST Filing',
    desc: 'Download GST-compliant invoices, bulk export for CA submissions, and automated audit trails across all freight transactions.',
    color: 'from-sky-500 to-cyan-500',
    bg: 'bg-sky-50',
    border: 'border-sky-100',
    tagColor: 'text-sky-700 bg-sky-50',
    Illustration: InvoiceIllustration,
    bullets: ['Auto GST breakdown', 'Bulk PDF export', 'Audit-ready trails'],
  },
  {
    id: 'rates',
    tag: 'Intelligence',
    title: 'Multi-Carrier Rate Engine',
    desc: 'Instant AI-powered rate comparison across all integrated carriers. Smart routing picks the lowest cost path that meets your SLA.',
    color: 'from-indigo-500 to-violet-500',
    bg: 'bg-indigo-50',
    border: 'border-indigo-100',
    tagColor: 'text-indigo-700 bg-indigo-50',
    Illustration: RateEngineIllustration,
    bullets: ['Real-time rate fetch', 'SLA-aware routing', 'Fuel surcharge calc'],
  },
  {
    id: 'customs',
    tag: 'Cross-Border',
    title: 'Customs & HS Code Docs',
    desc: 'Generate commercial invoices, lookup HS codes, estimate import duties, and verify country-specific documentation checklists instantly.',
    color: 'from-teal-500 to-green-500',
    bg: 'bg-teal-50',
    border: 'border-teal-100',
    tagColor: 'text-teal-700 bg-teal-50',
    Illustration: CustomsIllustration,
    bullets: ['Commercial invoice gen', 'Duty estimator', 'HS code lookup'],
  },
  {
    id: 'api',
    tag: 'Developer',
    title: 'Developer API & Webhooks',
    desc: 'Full REST API with idempotency keys, real-time webhooks, and sandbox environments. SDK support for Node.js, Python, and PHP.',
    color: 'from-gray-700 to-slate-800',
    bg: 'bg-slate-900',
    border: 'border-slate-700',
    tagColor: 'text-slate-300 bg-slate-800',
    Illustration: APIIllustration,
    bullets: ['REST API v2', 'Real-time webhooks', 'Sandbox & live modes'],
  },
];

/* ─────────────────────────────────────────────
   Hero Illustration (Dashboard Preview SVG)
───────────────────────────────────────────── */
const HeroDashboardIllustration = () => (
  <div className="relative w-full">
    {/* Glow orbs */}
    <div className="absolute -top-12 -right-12 h-56 w-56 bg-primary-400/20 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute -bottom-8 -left-8 h-40 w-40 bg-secondary-400/20 rounded-full blur-2xl pointer-events-none" />

    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 rounded-3xl border border-white/60 shadow-2xl overflow-hidden glass-panel"
    >
      {/* Top bar */}
      <div className="flex items-center gap-2 px-5 py-3 bg-primary-950 border-b border-white/5">
        <div className="flex gap-1.5">
          {['bg-rose-400', 'bg-amber-400', 'bg-emerald-400'].map(c => (
            <span key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />
          ))}
        </div>
        <div className="flex-1 flex justify-center">
          <div className="h-5 w-48 bg-white/10 rounded-full flex items-center justify-center">
            <span className="text-[9px] font-bold text-white/50 tracking-widest">AIRBEEZ Dashboard · Live</span>
          </div>
        </div>
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
      </div>

      {/* Main content area */}
      <div className="bg-white/95 p-5 space-y-4">
        {/* Stat row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Shipments Today', value: '1,284', trend: '+12%', color: 'text-primary-600' },
            { label: 'COD Pending', value: '₹2.4L', trend: '-3%', color: 'text-violet-600' },
            { label: 'Delivery Rate', value: '97.2%', trend: '+0.4%', color: 'text-emerald-600' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="p-3 rounded-2xl bg-gray-50 border border-gray-100"
            >
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{s.label}</p>
              <p className={`text-base font-extrabold font-heading mt-1 ${s.color}`}>{s.value}</p>
              <p className="text-[9px] font-bold text-emerald-500">{s.trend}</p>
            </motion.div>
          ))}
        </div>

        {/* Map area */}
        <div className="h-36 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 overflow-hidden relative flex items-center justify-center">
          <svg viewBox="0 0 400 140" className="w-full h-full absolute inset-0 opacity-30" fill="none">
            <path d="M20 110 Q80 30 180 60 Q280 90 360 40" stroke="#2563eb" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M60 80 Q140 20 220 50 Q300 80 380 30" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="3 5" />
            {[20, 180, 360].map((x, i) => (
              <g key={i}>
                <circle cx={x} cy={i === 0 ? 110 : i === 1 ? 60 : 40} r="5" fill="#2563eb" opacity="0.5" />
                <circle cx={x} cy={i === 0 ? 110 : i === 1 ? 60 : 40} r="10" fill="#2563eb" opacity="0.15" />
              </g>
            ))}
          </svg>
          <div className="relative z-10 flex flex-col items-center">
            <Globe2 className="h-8 w-8 text-primary-400 opacity-60" />
            <span className="text-[9px] font-bold text-primary-400 mt-1 uppercase tracking-widest">Live Carrier Map</span>
          </div>
          {/* floating ping */}
          {[
            { top: '25%', left: '20%' },
            { top: '55%', left: '50%' },
            { top: '30%', left: '80%' },
          ].map((pos, i) => (
            <span
              key={i}
              className="absolute h-3 w-3 rounded-full bg-primary-500 animate-ping"
              style={{ top: pos.top, left: pos.left, animationDelay: `${i * 0.4}s` }}
            />
          ))}
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-emerald-100 flex items-center justify-center">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-emerald-600 uppercase">Latest Delivery</p>
              <p className="text-xs font-extrabold text-primary-950">SHP-9821 · Mumbai</p>
            </div>
          </div>
          <div className="p-3 rounded-2xl bg-violet-50 border border-violet-100 flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-violet-100 flex items-center justify-center">
              <Zap className="h-4 w-4 text-violet-600" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-violet-600 uppercase">AI Routing</p>
              <p className="text-xs font-extrabold text-primary-950">Saved ₹18,240 today</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>

    {/* Floating card 1 */}
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className="absolute -left-6 top-1/3 p-3 glass-panel rounded-2xl border border-white/60 shadow-lg flex items-center gap-2 z-20 hidden lg:flex"
    >
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
      <span className="text-xs font-bold text-primary-950 whitespace-nowrap">99.4% SLA</span>
    </motion.div>

    {/* Floating card 2 */}
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.0, duration: 0.5 }}
      className="absolute -right-6 bottom-1/4 p-3 glass-panel rounded-2xl border border-white/60 shadow-lg flex items-center gap-2 z-20 hidden lg:flex"
    >
      <TrendingUp className="h-4 w-4 text-primary-600" />
      <span className="text-xs font-bold text-primary-950 whitespace-nowrap">+34% Cost Savings</span>
    </motion.div>
  </div>
);

/* ─────────────────────────────────────────────
   Feature Card
───────────────────────────────────────────── */
const FeatureCard: React.FC<{ feature: typeof features[0]; index: number }> = ({ feature, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const isDark = feature.id === 'api';

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      custom={index % 3}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={`group relative flex flex-col rounded-3xl border overflow-hidden cursor-default ${
        isDark
          ? 'bg-primary-950 border-slate-700'
          : `bg-white ${feature.border}`
      } shadow-sm hover:shadow-xl transition-shadow duration-300`}
    >
      {/* Illustration area */}
      <div className={`h-44 p-4 flex items-center justify-center ${isDark ? 'bg-slate-900' : feature.bg}`}>
        <motion.div
          className="w-full h-full max-w-[200px]"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.3 }}
        >
          <feature.Illustration />
        </motion.div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-3">
        <span className={`self-start text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${
          isDark ? 'text-slate-300 bg-slate-800' : feature.tagColor
        }`}>
          {feature.tag}
        </span>
        <h3 className={`font-heading font-extrabold text-lg leading-snug ${isDark ? 'text-white' : 'text-primary-950'}`}>
          {feature.title}
        </h3>
        <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
          {feature.desc}
        </p>
        <ul className="flex flex-col gap-1.5 mt-auto pt-3">
          {feature.bullets.map(b => (
            <li key={b} className="flex items-center gap-2">
              <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${isDark ? 'text-emerald-400' : 'text-emerald-500'}`} />
              <span className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Gradient accent bottom bar */}
      <div className={`h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${feature.color} transition-all duration-500`} />
    </motion.div>
  );
};

/* ─────────────────────────────────────────────
   How it Works Steps
───────────────────────────────────────────── */
const steps = [
  {
    step: '01',
    title: 'Connect Your Store',
    desc: 'Link your Shopify, WooCommerce, or custom backend in minutes via REST API or our plug-and-play SDKs.',
    icon: '🔌',
  },
  {
    step: '02',
    title: 'Configure Your Carriers',
    desc: 'Add your carrier accounts or use Airbeez pre-negotiated rates across 25+ global couriers instantly.',
    icon: '⚡',
  },
  {
    step: '03',
    title: 'Ship, Track & Settle',
    desc: 'Book shipments, track in real-time, auto-reconcile COD, and resolve disputes — all from one place.',
    icon: '🚀',
  },
];

/* ─────────────────────────────────────────────
   Stats
───────────────────────────────────────────── */
const stats = [
  { value: '25+', label: 'Carrier integrations', sub: 'Direct API' },
  { value: '99.4%', label: 'SLA delivery rate', sub: 'Across all lanes' },
  { value: '<4 hrs', label: 'Customs clearance', sub: 'Average time' },
  { value: '10K+', label: 'Enterprise merchants', sub: 'Globally active' },
];

/* ─────────────────────────────────────────────
   Main Page Component
───────────────────────────────────────────── */
export const Features: React.FC = () => {
  const featuresRef = useRef(null);
  const stepsRef = useRef(null);
  const featuresInView = useInView(featuresRef, { once: true, margin: '-80px' });
  const stepsInView = useInView(stepsRef, { once: true, margin: '-80px' });

  return (
    <div className="relative overflow-hidden w-full">
      {/* ── Background ── */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[480px] w-full max-w-5xl bg-radial-to-b from-primary-200/20 via-secondary-200/8 to-transparent blur-3xl pointer-events-none" />

      {/* ══════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════ */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-28 lg:pt-24 lg:pb-36 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left: Text */}
        <div className="lg:col-span-6 flex flex-col gap-7 text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-primary-50 border border-primary-100"
          >
            <Zap className="h-3.5 w-3.5 text-primary-600" />
            <span className="text-xs font-bold text-primary-700 uppercase tracking-wide">Platform Features</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-primary-950 tracking-tight leading-[1.1]"
          >
            Everything you need to{' '}
            <span className="gradient-text">ship smarter.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed max-w-xl"
          >
            From booking to delivery to returns — Airbeez consolidates your entire logistics stack into one intelligent platform. No more juggling between 10 courier dashboards.
          </motion.p>

          {/* Feature count badges */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex flex-wrap gap-2"
          >
            {[
              '9 Core Modules',
              '25+ Carriers',
              'REST API',
              'Real-time Webhooks',
              'GST Compliant',
            ].map(badge => (
              <span
                key={badge}
                className="text-xs font-bold text-primary-700 bg-primary-50 border border-primary-100 px-3 py-1.5 rounded-full"
              >
                {badge}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-primary-500/20">
                Start for Free <ArrowRight className="h-4.5 w-4.5" />
              </Button>
            </Link>
            <Link to="/login?demo=true">
              <Button size="lg" variant="glass" className="w-full sm:w-auto">
                Live Demo Console
              </Button>
            </Link>
          </motion.div>

          {/* Trust line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center gap-5 pt-2"
          >
            {[
              '✓ No setup fee',
              '✓ Cancel anytime',
              '✓ 24/7 SLA support',
            ].map(t => (
              <span key={t} className="text-xs font-semibold text-gray-400">{t}</span>
            ))}
          </motion.div>
        </div>

        {/* Right: Dashboard Illustration */}
        <div className="lg:col-span-6 relative">
          <HeroDashboardIllustration />
        </div>
      </section>

      {/* ══════════════════════════════════════
          FEATURES GRID
      ══════════════════════════════════════ */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-28">
        {/* Section header */}
        <motion.div
          ref={featuresRef}
          initial={{ opacity: 0, y: 24 }}
          animate={featuresInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center flex flex-col items-center gap-3 mb-14"
        >
          <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">Platform Modules</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-primary-950 tracking-tight max-w-2xl">
            9 modules. One unified platform.
          </h2>
          <p className="text-sm text-gray-500 max-w-xl font-medium leading-relaxed">
            Each module is purpose-built for a specific logistics workflow — and they all talk to each other seamlessly.
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={featuresInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => (
            <FeatureCard key={feature.id} feature={feature} index={i} />
          ))}
        </motion.div>
      </section>

      {/* ══════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════ */}
      <section className="relative z-10 bg-gray-50/80 border-y border-gray-100 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            ref={stepsRef}
            initial={{ opacity: 0, y: 24 }}
            animate={stepsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center flex flex-col items-center gap-3 mb-16"
          >
            <span className="text-xs font-bold text-secondary-600 uppercase tracking-wider">How it works</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-primary-950 tracking-tight">
              Live in 3 simple steps
            </h2>
            <p className="text-sm text-gray-500 max-w-lg font-medium">
              Integrate once, scale forever. Airbeez is built for teams who move fast.
            </p>
          </motion.div>

          <div className="relative">
            {/* Connecting line (desktop) */}
            <div className="absolute top-12 left-[16.66%] right-[16.66%] h-0.5 bg-gradient-to-r from-primary-200 via-secondary-300 to-accent-200 hidden md:block" />

            <motion.div
              variants={stagger}
              initial="hidden"
              animate={stepsInView ? 'visible' : 'hidden'}
              className="grid grid-cols-1 md:grid-cols-3 gap-10"
            >
              {steps.map((step, i) => (
                <motion.div
                  key={step.step}
                  variants={fadeUp}
                  custom={i}
                  className="flex flex-col items-center text-center gap-5"
                >
                  <div className="relative">
                    <div className="h-24 w-24 rounded-3xl bg-white border-2 border-primary-100 flex flex-col items-center justify-center shadow-lg">
                      <span className="text-3xl mb-1">{step.icon}</span>
                      <span className="text-[9px] font-extrabold text-primary-300 tracking-widest uppercase">STEP {step.step}</span>
                    </div>
                    {/* Step number badge */}
                    <div className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-primary-600 text-white text-[10px] font-extrabold flex items-center justify-center shadow-md">
                      {i + 1}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading font-extrabold text-lg text-primary-950">{step.title}</h3>
                    <p className="text-sm text-gray-500 font-medium leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STATS BANNER
      ══════════════════════════════════════ */}
      <section className="relative bg-primary-950 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-radial-to-b from-primary-800/30 to-primary-950 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-64 w-full max-w-3xl bg-secondary-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((stat, i) => {
            const ref = useRef(null);
            const inView = useInView(ref, { once: true });
            return (
              <motion.div
                ref={ref}
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col gap-2 text-center md:text-left"
              >
                <span className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-sm font-bold text-primary-200">{stat.label}</span>
                <span className="text-xs text-gray-400 font-medium">{stat.sub}</span>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA SECTION
      ══════════════════════════════════════ */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-center gap-7"
        >
          {/* Decorative spark */}
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-primary-600 to-secondary-500 flex items-center justify-center shadow-xl shadow-primary-500/30">
            <Zap className="h-7 w-7 text-white" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-primary-950 tracking-tight max-w-3xl leading-tight">
            Ready to transform your{' '}
            <span className="gradient-text">logistics operations?</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed max-w-lg">
            Join 10,000+ merchants already using Airbeez to save time, cut shipping costs, and deliver better customer experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-primary-500/20">
                Create Free Account <ArrowRight className="h-4.5 w-4.5 ml-1" />
              </Button>
            </Link>
            <Link to="/login?demo=true">
              <Button size="lg" variant="glass" className="w-full sm:w-auto">
                Explore Live Demo
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-semibold text-gray-400">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> No credit card required</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Free sandbox environment</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Go live in under 24 hours</span>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
