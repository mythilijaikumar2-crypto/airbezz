import { create } from 'zustand';

export interface User {
  id: string;
  name: string;
  email: string;
  companyName: string;
  kycStatus: 'NOT_STARTED' | 'PENDING' | 'APPROVED' | 'REJECTED';
  role: 'ADMIN' | 'USER';
  walletBalance: number;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: Partial<User> & { password?: string }) => Promise<boolean>;
  logout: () => void;
  updateKYC: (status: User['kycStatus']) => void;
  updateWalletBalance: (amount: number) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: {
    id: 'usr_98124',
    name: 'Sathish Kumar',
    email: 'sathish@airbezz.com',
    companyName: 'AIRBEZZ EXPRESS PRIVATE LIMITED',
    kycStatus: 'APPROVED',
    role: 'ADMIN',
    walletBalance: 2450.75,
  },
  isAuthenticated: true, // Auto login for premium user experience demonstration
  isLoading: false,
  error: null,
  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      const mockUser: User = {
        id: 'usr_98124',
        name: 'Sathish Kumar',
        email: email,
        companyName: 'AIRBEZZ EXPRESS PRIVATE LIMITED',
        kycStatus: 'APPROVED',
        role: 'ADMIN',
        walletBalance: 2450.75,
      };
      
      set({ user: mockUser, isAuthenticated: true, isLoading: false });
      return true;
    } catch (e: any) {
      set({ error: e.message || 'Login failed', isLoading: false });
      return false;
    }
  },
  signup: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const newUser: User = {
        id: `usr_${Math.floor(Math.random() * 90000) + 10000}`,
        name: userData.name || 'Demo User',
        email: userData.email || 'user@demo.com',
        companyName: userData.companyName || 'SaaS Freight Corp',
        kycStatus: 'PENDING',
        role: 'USER',
        walletBalance: 0.00,
      };
      set({ user: newUser, isAuthenticated: true, isLoading: false });
      return true;
    } catch (e: any) {
      set({ error: e.message || 'Registration failed', isLoading: false });
      return false;
    }
  },
  logout: () => {
    set({ user: null, isAuthenticated: false });
  },
  updateKYC: (status) => {
    set((state) => ({
      user: state.user ? { ...state.user, kycStatus: status } : null,
    }));
  },
  updateWalletBalance: (amount) => {
    set((state) => ({
      user: state.user ? { ...state.user, walletBalance: state.user.walletBalance + amount } : null,
    }));
  },
}));
