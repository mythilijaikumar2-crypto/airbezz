import React, { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { 
  Wallet2, 
  Plus, 
  ArrowUpRight, 
  ArrowDownLeft, 
  DollarSign, 
  CreditCard, 
  TrendingUp, 
  FileText,
  AlertCircle
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Table } from '@/components/ui/Table';
import { Input } from '@/components/ui/Input';

interface Transaction {
  id: string;
  date: string;
  desc: string;
  type: 'Credit' | 'Debit';
  amount: string;
  status: 'Settled' | 'Pending';
}

const initialTransactions: Transaction[] = [
  { id: 'TXN-90214', date: '2026-07-04', desc: 'Pre-funded Wallet Topup via Visa (*4242)', type: 'Credit', amount: '+$1,000.00', status: 'Settled' },
  { id: 'TXN-90112', date: '2026-07-02', desc: 'Shipment SH-98124 Booking (DHL Express)', type: 'Debit', amount: '-$120.50', status: 'Settled' },
  { id: 'TXN-90108', date: '2026-06-28', desc: 'Shipment SH-98108 Booking (DHL Express)', type: 'Debit', amount: '-$95.00', status: 'Settled' },
  { id: 'TXN-89801', date: '2026-06-20', desc: 'COD Remittance Reimbursement', type: 'Credit', amount: '+$340.25', status: 'Settled' },
];

export const Wallet: React.FC = () => {
  const { user, updateWalletBalance } = useAuthStore();
  const [txns, setTxns] = useState<Transaction[]>(initialTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [amountStr, setAmountStr] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleAddFunds = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(amountStr);
    if (isNaN(parsed) || parsed <= 0) {
      setErrorMessage('Please enter a valid positive dollar amount.');
      return;
    }

    updateWalletBalance(parsed);
    const newTxn: Transaction = {
      id: `TXN-${Math.floor(Math.random() * 90000) + 10000}`,
      date: new Date().toISOString().split('T')[0],
      desc: 'Pre-funded Wallet Topup (Credit Card)',
      type: 'Credit',
      amount: `+$${parsed.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      status: 'Settled',
    };

    setTxns([newTxn, ...txns]);
    setIsModalOpen(false);
    setAmountStr('');
    setErrorMessage('');
  };

  const columns = [
    { key: 'id', header: 'Transaction ID', render: (row: Transaction) => <span className="font-bold text-primary-950">{row.id}</span> },
    { key: 'date', header: 'Date', render: (row: Transaction) => <span className="text-gray-500 font-semibold">{row.date}</span> },
    { key: 'desc', header: 'Transaction Details', render: (row: Transaction) => <span className="text-gray-700 font-semibold">{row.desc}</span> },
    { key: 'type', header: 'Type', render: (row: Transaction) => (
        <span className={`font-semibold flex items-center gap-1 ${row.type === 'Credit' ? 'text-emerald-600' : 'text-gray-600'}`}>
          {row.type === 'Credit' ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
          {row.type}
        </span>
      )
    },
    { key: 'amount', header: 'Amount', render: (row: Transaction) => (
        <span className={`font-extrabold ${row.type === 'Credit' ? 'text-emerald-600' : 'text-primary-950'}`}>
          {row.amount}
        </span>
      )
    },
    { key: 'status', header: 'Status', render: (row: Transaction) => (
        <Badge variant={row.status === 'Settled' ? 'success' : 'warning'}>
          {row.status}
        </Badge>
      )
    },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">Virtual Wallet & Ledger</h1>
          <p className="text-sm text-gray-500 font-medium">Recharge pre-funded credit balances, adjust COD collection, and inspect logs</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4.5 w-4.5 mr-1" /> Add Shipping Credits
        </Button>
      </div>

      {/* Account overview balance panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card isHoverable={false} className="bg-primary-950 text-white relative overflow-hidden flex flex-col justify-between h-44">
          <div className="absolute inset-0 bg-radial-to-b from-primary-900/50 to-primary-950 pointer-events-none" />
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Available Balance</span>
              <h2 className="text-3xl font-extrabold font-heading mt-1">
                ${user?.walletBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </h2>
            </div>
            <Wallet2 className="h-8 w-8 text-primary-400" />
          </div>
          <div className="relative z-10 flex justify-between items-center text-xs text-gray-400 border-t border-white/10 pt-3">
            <span>Pre-funded Account</span>
            <span className="text-emerald-400 font-bold">100% SLA Active</span>
          </div>
        </Card>

        <Card isHoverable={false} className="flex flex-col justify-between h-44">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">COD Collections Escrow</span>
              <h2 className="text-3xl font-extrabold text-primary-950 font-heading mt-1">$480.50</h2>
            </div>
            <TrendingUp className="h-6 w-6 text-emerald-500" />
          </div>
          <p className="text-xs text-gray-500 leading-relaxed font-semibold">
            COD collections from deliveries are cleared and settled every Friday at 12:00 UTC.
          </p>
        </Card>

        <Card isHoverable={false} className="flex flex-col justify-between h-44">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Reserved for Customs</span>
              <h2 className="text-3xl font-extrabold text-primary-950 font-heading mt-1">$150.00</h2>
            </div>
            <FileText className="h-6 w-6 text-primary-600" />
          </div>
          <p className="text-xs text-gray-500 leading-relaxed font-semibold">
            Funds temporarily held in escrow pending border clearance assessments.
          </p>
        </Card>
      </div>

      {/* Transaction History ledger table */}
      <Table columns={columns} data={txns} emptyMessage="No transactions found in this wallet ledger." />

      {/* Add Funds Modal popup */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full border border-gray-100 shadow-2xl p-6">
            <h3 className="font-heading font-extrabold text-lg text-primary-950 mb-1 flex items-center gap-1.5">
              <CreditCard className="h-5 w-5 text-primary-600" /> Add Shipping Credits
            </h3>
            <p className="text-xs text-gray-400 mb-4">Recharge your pre-funded credit lines to enable automatic shipping label generation.</p>

            <form onSubmit={handleAddFunds} className="flex flex-col gap-4">
              {errorMessage && (
                <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-red-200">
                  <AlertCircle className="h-4 w-4 shrink-0" /> {errorMessage}
                </div>
              )}
              <Input
                label="Recharge Amount ($ USD)"
                type="number"
                placeholder="500"
                value={amountStr}
                onChange={(e) => setAmountStr(e.target.value)}
                leftIcon={<DollarSign className="h-4 w-4" />}
              />
              <div className="flex gap-3 mt-2">
                <Button type="button" variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  Recharge Wallet
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
