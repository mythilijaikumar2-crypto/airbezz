import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryProvider } from '@/providers/QueryProvider';
import { useAuthStore } from '@/store/authStore';

// Layouts
import { PublicLayout } from '@/layouts/PublicLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { DashboardLayout } from '@/layouts/DashboardLayout';

// Pages
import { Landing } from '@/pages/landing/Landing';
import { Features } from '@/pages/features/Features';
import { Login } from '@/pages/auth/Login';
import { Register } from '@/pages/auth/Register';
import { Dashboard } from '@/pages/dashboard/Dashboard';
import { Shipments } from '@/pages/shipments/Shipments';
import { Rates } from '@/pages/rates/Rates';
import { Tracking } from '@/pages/tracking/Tracking';
import { Orders } from '@/pages/orders/Orders';
import { Wallet } from '@/pages/wallet/Wallet';
import { Billing } from '@/pages/billing/Billing';
import { Documents } from '@/pages/documents/Documents';
import { Integrations } from '@/pages/integrations/Integrations';
import { Profile } from '@/pages/profile/Profile';
import { Settings } from '@/pages/settings/Settings';
import { Support } from '@/pages/support/Support';
import { Pincode } from '@/pages/pincode/Pincode';
import { Bulk } from '@/pages/bulk/Bulk';
import { Cod } from '@/pages/cod/Cod';
import { Ndr } from '@/pages/ndr/Ndr';
import { WeightDispute } from '@/pages/weight-dispute/WeightDispute';
import { Customs } from '@/pages/customs/Customs';
import { Returns } from '@/pages/returns/Returns';
import { Users } from '@/pages/users/Users';
import { Invoices } from '@/pages/invoices/Invoices';
import { Developer } from '@/pages/developer/Developer';
import { Solutions } from '@/pages/solutions/Solutions';
import { Network } from '@/pages/network/Network';
import { Pricing } from '@/pages/pricing/Pricing';

// Protective Router wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

function App() {
  return (
    <QueryProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/features" element={<Features />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/network" element={<Network />} />
            <Route path="/pricing" element={<Pricing />} />
          </Route>

          {/* Authentication Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Private Dashboards */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="shipments" element={<Shipments />} />
            <Route path="rates" element={<Rates />} />
            <Route path="tracking" element={<Tracking />} />
            <Route path="orders" element={<Orders />} />
            <Route path="wallet" element={<Wallet />} />
            <Route path="billing" element={<Billing />} />
            <Route path="documents" element={<Documents />} />
            <Route path="integrations" element={<Integrations />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
            <Route path="support" element={<Support />} />
            <Route path="pincode" element={<Pincode />} />
            <Route path="bulk" element={<Bulk />} />
            <Route path="cod" element={<Cod />} />
            <Route path="ndr" element={<Ndr />} />
            <Route path="weight-dispute" element={<WeightDispute />} />
            <Route path="customs" element={<Customs />} />
            <Route path="returns" element={<Returns />} />
            <Route path="users" element={<Users />} />
            <Route path="invoices" element={<Invoices />} />
            <Route path="developer" element={<Developer />} />
          </Route>

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryProvider>
  );
}

export default App;
