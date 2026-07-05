import React, { useState, useRef, useEffect, memo } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import logoImg from '@/assets/logo1.png';
import {
  LayoutDashboard, Send, Calculator, MapPin, ShoppingBag, Wallet,
  Receipt, FileText, Cpu, UserCircle, Coins, Settings, HelpCircle,
  Search, Upload, Menu, X, ChevronLeft, ChevronRight, LogOut, Bell,
  Wallet2, AlertTriangle, Scale, Globe, RotateCcw, Code, ChevronDown,
  PlaneTakeoff, Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/utils/cn';

const navGroups = [
  { label: 'Main', items: [{ label: 'Overview', to: '/dashboard', icon: LayoutDashboard, exact: true }] },
  { label: 'Shipping', items: [
    { label: 'Shipments',       to: '/dashboard/shipments', icon: Send },
    { label: 'Rate Calculator', to: '/dashboard/rates',     icon: Calculator },
    { label: 'Live Tracking',   to: '/dashboard/tracking',  icon: MapPin },
    { label: 'Sync Orders',     to: '/dashboard/orders',    icon: ShoppingBag },
    { label: 'Bulk Upload',     to: '/dashboard/bulk',      icon: Upload },
    { label: 'Pincode Checker', to: '/dashboard/pincode',   icon: Search },
  ]},
  { label: 'Finance', items: [
    { label: 'Wallet & Ledger',    to: '/dashboard/wallet',   icon: Wallet },
    { label: 'COD Remittance',     to: '/dashboard/cod',      icon: Coins },
    { label: 'Billing & Invoices', to: '/dashboard/billing',  icon: Receipt },
    { label: 'Invoices & GST',     to: '/dashboard/invoices', icon: Receipt },
  ]},
  { label: 'Operations', items: [
    { label: 'NDR Desk',        to: '/dashboard/ndr',            icon: AlertTriangle },
    { label: 'Returns & RTO',   to: '/dashboard/returns',        icon: RotateCcw },
    { label: 'Weight Disputes', to: '/dashboard/weight-dispute', icon: Scale },
    { label: 'Customs Desk',    to: '/dashboard/customs',        icon: Globe },
  ]},
  { label: 'Account', items: [
    { label: 'Document Center', to: '/dashboard/documents',    icon: FileText },
    { label: 'Integrations',    to: '/dashboard/integrations', icon: Cpu },
    { label: 'Developer Desk',  to: '/dashboard/developer',    icon: Code },
    { label: 'Role Management', to: '/dashboard/users',        icon: UserCircle },
    { label: 'KYC & Profile',   to: '/dashboard/profile',      icon: UserCircle },
    { label: 'Settings',        to: '/dashboard/settings',     icon: Settings },
    { label: 'Support Desk',    to: '/dashboard/support',      icon: HelpCircle },
  ]},
];

const pageTitles: Record<string, { title: string; sub: string }> = {
  '/dashboard':               { title: 'Overview',           sub: 'Welcome back to your logistics hub' },
  '/dashboard/shipments':     { title: 'Shipments',          sub: 'Manage all your active and past shipments' },
  '/dashboard/rates':         { title: 'Rate Calculator',    sub: 'Compare carrier rates instantly' },
  '/dashboard/tracking':      { title: 'Live Tracking',      sub: 'Real-time GPS tracking across all carriers' },
  '/dashboard/orders':        { title: 'Sync Orders',        sub: 'Sync orders from your stores' },
  '/dashboard/wallet':        { title: 'Wallet & Ledger',    sub: 'Manage your pre-funded shipping wallet' },
  '/dashboard/billing':       { title: 'Billing & Invoices', sub: 'Your billing history and invoices' },
  '/dashboard/documents':     { title: 'Document Center',    sub: 'Shipping labels, manifests, and more' },
  '/dashboard/integrations':  { title: 'Integrations',       sub: 'Connect your tools and platforms' },
  '/dashboard/profile':       { title: 'KYC & Profile',      sub: 'Manage your account and KYC documents' },
  '/dashboard/pincode':       { title: 'Pincode Checker',    sub: 'Check carrier serviceability by pincode' },
  '/dashboard/bulk':          { title: 'Bulk Upload',        sub: 'Upload multiple shipments at once' },
  '/dashboard/cod':           { title: 'COD Remittance',     sub: 'Track and manage cash-on-delivery settlements' },
  '/dashboard/ndr':           { title: 'NDR Desk',           sub: 'Action your non-delivery reports' },
  '/dashboard/weight-dispute':{ title: 'Weight Disputes',    sub: 'Detect and dispute weight overcharges' },
  '/dashboard/customs':       { title: 'Customs Desk',       sub: 'Customs clearance and HS code tools' },
  '/dashboard/returns':       { title: 'Returns & RTO',      sub: 'Manage return shipments and RTO flow' },
  '/dashboard/users':         { title: 'Role Management',    sub: 'Manage team members and permissions' },
  '/dashboard/invoices':      { title: 'Invoices & GST',     sub: 'Download GST-compliant tax invoices' },
  '/dashboard/developer':     { title: 'Developer Desk',     sub: 'API keys, webhooks, and integration docs' },
  '/dashboard/settings':      { title: 'Settings',           sub: 'Platform preferences and configuration' },
  '/dashboard/support':       { title: 'Support Desk',       sub: 'Get help from our logistics team' },
};

/* ── SideNavItem ── */
interface NavItemProps {
  to: string; icon: React.ElementType; label: string; exact?: boolean;
  isCollapsed: boolean; isActive: boolean;
  onClick?: () => void; itemRef?: React.Ref<HTMLAnchorElement>;
}
const SideNavItem = memo<NavItemProps>(({ to, icon: Icon, label, exact, isCollapsed, isActive, onClick, itemRef }) => (
  <NavLink to={to} end={exact} ref={itemRef} onClick={onClick}
    className={cn(
      'group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150',
      isActive ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
    )}
  >
    <Icon className={cn('h-4.5 w-4.5 shrink-0', isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-700')} />
    {!isCollapsed && <span className="truncate">{label}</span>}
    {!isCollapsed && isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white/70" />}
    {isCollapsed && (
      <div className="absolute left-[68px] z-50 bg-gray-900 text-white text-xs font-semibold px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap shadow-lg">
        {label}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 h-2 w-2 bg-gray-900 rotate-45" />
      </div>
    )}
  </NavLink>
));
SideNavItem.displayName = 'SideNavItem';

/* ──────────────────────────────────────────────────
   SidebarContent — MODULE LEVEL with React.memo
   Must be OUTSIDE DashboardLayout so its identity
   is stable across renders → nav element never
   remounts → scrollTop is preserved on navigation
────────────────────────────────────────────────── */
interface SidebarContentProps {
  collapsed: boolean; onItemClick?: () => void; pathname: string;
  onNavigate: (path: string) => void; onLogout: () => void;
  userName: string; userRole: string; userInitials: string;
  navRef: React.RefObject<HTMLElement>;
  activeRef: React.MutableRefObject<HTMLAnchorElement | null>;
}
const SidebarContent = memo<SidebarContentProps>(({
  collapsed, onItemClick, pathname, onNavigate, onLogout,
  userName, userRole, userInitials, navRef, activeRef,
}) => (
  <div className="flex flex-col h-full">
    {/* Logo */}
    <div className={cn('flex items-center border-b border-gray-100 h-[72px] shrink-0', collapsed ? 'justify-center px-3' : 'px-4')}>
      {collapsed
        ? <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary-600 to-secondary-500 flex items-center justify-center text-white shadow-md shrink-0"><PlaneTakeoff className="h-4.5 w-4.5 rotate-45" /></div>
        : <img src={logoImg} alt="AIRBEZZ" style={{ height: 44, width: 'auto', objectFit: 'contain' }} />
      }
    </div>

    {/* Nav — ref is stable because this component is module-level */}
    <nav ref={navRef} className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-5 scrollbar-thin">
      {navGroups.map(group => (
        <div key={group.label} className="flex flex-col gap-0.5">
          {!collapsed && <span className="text-[10px] font-extrabold text-gray-300 uppercase tracking-widest px-3 mb-1">{group.label}</span>}
          {collapsed  && <div className="h-px bg-gray-100 mx-1 mb-2" />}
          {group.items.map(item => {
            const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
            return (
              <SideNavItem
                key={item.to} to={item.to} icon={item.icon} label={item.label}
                exact={item.exact} isCollapsed={collapsed} isActive={active} onClick={onItemClick}
                itemRef={active ? (el: HTMLAnchorElement | null) => { activeRef.current = el; } : undefined}
              />
            );
          })}
        </div>
      ))}
    </nav>

    {/* AI badge */}
    {!collapsed && (
      <div className="mx-3 mb-3 p-3 rounded-2xl bg-gradient-to-br from-primary-50 to-secondary-50 border border-primary-100/50 flex items-center gap-2.5">
        <div className="h-7 w-7 rounded-lg bg-gradient-to-tr from-primary-500 to-secondary-500 flex items-center justify-center shrink-0"><Sparkles className="h-3.5 w-3.5 text-white" /></div>
        <div>
          <p className="text-[10px] font-extrabold text-primary-700 uppercase tracking-wider">AI Routing Active</p>
          <p className="text-[9px] font-medium text-gray-400">Optimizing your lanes...</p>
        </div>
      </div>
    )}

    {/* Footer */}
    <div className={cn('border-t border-gray-100 p-3 flex flex-col gap-1 shrink-0', collapsed && 'items-center')}>
      <button onClick={() => { onNavigate('/dashboard/profile'); onItemClick?.(); }}
        className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer', collapsed && 'justify-center')}>
        <div className="h-8 w-8 rounded-xl bg-secondary-100 text-secondary-700 flex items-center justify-center font-bold text-xs select-none border border-secondary-200 shrink-0">{userInitials}</div>
        {!collapsed && <div className="flex flex-col text-left min-w-0"><span className="text-xs font-bold text-gray-900 truncate">{userName}</span><span className="text-[10px] font-medium text-gray-400 capitalize">{userRole}</span></div>}
      </button>
      <button onClick={onLogout}
        className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer', collapsed && 'justify-center')}>
        <LogOut className="h-4.5 w-4.5 shrink-0" />
        {!collapsed && <span className="text-sm">Logout</span>}
      </button>
    </div>
  </div>
));
SidebarContent.displayName = 'SidebarContent';

/* ── Main Layout ── */
export const DashboardLayout: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const navScrollRef    = useRef<HTMLElement>(null);
  const activeItemRef   = useRef<HTMLAnchorElement | null>(null);
  const mainRef         = useRef<HTMLDivElement>(null);
  const scrollPositions = useRef<Record<string, number>>({});
  const prevPathRef     = useRef(location.pathname);

  // Save old scroll; restore new (rAF ensures content is painted first)
  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    scrollPositions.current[prevPathRef.current] = main.scrollTop;
    prevPathRef.current = location.pathname;
    const saved = scrollPositions.current[location.pathname] ?? 0;
    requestAnimationFrame(() => { main.scrollTop = saved; });
  }, [location.pathname]);

  // Scroll active sidebar item into view only when it's out of view
  useEffect(() => {
    const item = activeItemRef.current;
    const nav  = navScrollRef.current;
    if (!item || !nav) return;
    const nr = nav.getBoundingClientRect();
    const ir = item.getBoundingClientRect();
    if (ir.top < nr.top || ir.bottom > nr.bottom) {
      item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [location.pathname]);

  const pageInfo     = pageTitles[location.pathname] ?? { title: 'Dashboard', sub: 'AIRBEZZ Logistics Platform' };
  const handleLogout = () => { logout(); navigate('/'); };
  const userInitials = user?.name.split(' ').map(n => n[0]).join('').slice(0, 2) ?? '';

  const sidebarProps = {
    pathname: location.pathname, onNavigate: navigate, onLogout: handleLogout,
    userName: user?.name ?? '', userRole: user?.role ?? '', userInitials,
    navRef: navScrollRef as React.RefObject<HTMLElement>,
    activeRef: activeItemRef,
  };

  return (
    <div className="min-h-screen bg-gray-50/50 flex">

      {/* Desktop Sidebar */}
      <motion.aside animate={{ width: isCollapsed ? 72 : 256 }} transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="hidden md:flex flex-col border-r border-gray-100 bg-white sticky top-0 h-screen z-30 shrink-0 overflow-hidden">
        <SidebarContent collapsed={isCollapsed} {...sidebarProps} />
        <button onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute top-1/2 -right-3.5 -translate-y-1/2 h-7 w-7 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-500 hover:text-primary-600 hover:border-primary-200 transition-colors z-10 cursor-pointer"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
          {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>
      </motion.aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden" onClick={() => setIsMobileOpen(false)} />
            <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-white z-50 border-r border-gray-100 shadow-2xl md:hidden overflow-hidden">
              <button onClick={() => setIsMobileOpen(false)}
                className="absolute top-4 right-4 h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors z-10 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
              <SidebarContent collapsed={false} onItemClick={() => setIsMobileOpen(false)} {...sidebarProps} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Body */}
      <div ref={mainRef} className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <header className="h-[72px] bg-white border-b border-gray-100 flex items-center justify-between px-5 sticky top-0 z-20 shrink-0 gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button onClick={() => setIsMobileOpen(true)}
              className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 hover:text-primary-600 transition-colors md:hidden cursor-pointer shrink-0" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:flex flex-col min-w-0">
              <p className="text-[10px] font-extrabold text-gray-300 uppercase tracking-widest leading-none">AIRBEZZ Platform</p>
              <h1 className="text-base font-extrabold font-heading text-gray-900 leading-tight truncate mt-0.5">{pageInfo.title}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button onClick={() => navigate('/dashboard/wallet')}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary-50 hover:bg-primary-100 border border-primary-100 transition-colors cursor-pointer">
              <Wallet2 className="h-4 w-4 text-primary-600 shrink-0" />
              <span className="text-xs font-medium text-gray-500 hidden lg:inline">Balance:</span>
              <span className="text-sm font-extrabold text-primary-700">
                ₹{user?.walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 0 })}
              </span>
            </button>
            <button className="relative h-9 w-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-primary-600 transition-colors cursor-pointer">
              <Bell className="h-4.5 w-4.5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>
            <button className="hidden md:flex items-center gap-1.5 h-9 px-3 rounded-xl bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-100 text-primary-600 hover:from-primary-100 hover:to-secondary-100 transition-colors cursor-pointer">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="text-xs font-bold">AI Active</span>
            </button>
            <button onClick={() => navigate('/dashboard/profile')}
              className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all cursor-pointer group">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-secondary-100 to-primary-100 text-secondary-700 flex items-center justify-center font-extrabold text-xs select-none border border-secondary-200 shrink-0">{userInitials}</div>
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-xs font-bold text-gray-900 leading-tight group-hover:text-primary-600 transition-colors">{user?.name}</span>
                <span className="text-[10px] font-medium text-gray-400 capitalize leading-none">{user?.role?.toLowerCase()}</span>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-gray-400 hidden lg:block" />
            </button>
          </div>
        </header>

        <div className="hidden sm:flex items-center gap-3 px-6 py-2.5 bg-gray-50/80 border-b border-gray-100">
          <span className="text-xs font-medium text-gray-400 leading-none">{pageInfo.sub}</span>
        </div>

        <main className="flex-1 p-5 md:p-7 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
