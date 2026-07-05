import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Search, 
  Printer, 
  Eye,
  CheckCircle,
  FileCheck,
  CreditCard,
  ExternalLink
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Table } from '@/components/ui/Table';

interface Invoice {
  id: string;
  date: string;
  desc: string;
  type: 'Freight Charge' | 'Customs Duty' | 'Surcharge Adjustment';
  amount: string;
  status: 'Paid' | 'Unpaid';
}

const mockInvoices: Invoice[] = [
  { id: 'INV-72891', date: '2026-07-04', desc: 'Freight Charges for SH-98124 (JFK-LHR)', type: 'Freight Charge', amount: '$120.50', status: 'Paid' },
  { id: 'INV-72886', date: '2026-07-02', desc: 'Customs Duty & Clearance Fees for SH-98119', type: 'Customs Duty', amount: '$85.00', status: 'Unpaid' },
  { id: 'INV-72880', date: '2026-06-30', desc: 'Freight Charges for SH-98112 (LAX-SYD)', type: 'Freight Charge', amount: '$340.20', status: 'Paid' },
  { id: 'INV-72874', date: '2026-06-28', desc: 'Freight Charges for SH-98108 (SFO-BOM)', type: 'Freight Charge', amount: '$95.00', status: 'Paid' },
  { id: 'INV-72861', date: '2026-06-25', desc: 'Remote Area Delivery Surcharge Adjustment', type: 'Surcharge Adjustment', amount: '$45.00', status: 'Paid' },
];

export const Billing: React.FC = () => {
  const [invoices, setInvoices] = useState(mockInvoices);
  const [filterText, setFilterText] = useState('');
  const [downloadingDoc, setDownloadingDoc] = useState<string | null>(null);

  const handlePayInvoice = (id: string) => {
    setInvoices(invoices.map(inv => inv.id === id ? { ...inv, status: 'Paid' as const } : inv));
  };

  const simulateDownload = (docName: string) => {
    setDownloadingDoc(docName);
    setTimeout(() => {
      // Simulate file download by creating a fake text blob
      const element = document.createElement("a");
      const file = new Blob([`AIRBEEZ LOGISTICS PDF MOCKUP FOR: ${docName}`], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `${docName.toLowerCase().replace(/\s+/g, '_')}_mockup.pdf`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      setDownloadingDoc(null);
    }, 1000);
  };

  const filteredInvoices = invoices.filter(inv => 
    inv.id.toLowerCase().includes(filterText.toLowerCase()) ||
    inv.desc.toLowerCase().includes(filterText.toLowerCase()) ||
    inv.type.toLowerCase().includes(filterText.toLowerCase())
  );

  const columns = [
    { key: 'id', header: 'Invoice ID', render: (row: Invoice) => <span className="font-bold text-primary-950">{row.id}</span> },
    { key: 'date', header: 'Due Date', render: (row: Invoice) => <span className="text-gray-500 font-semibold">{row.date}</span> },
    { key: 'desc', header: 'Description', render: (row: Invoice) => <span className="text-gray-700 font-semibold">{row.desc}</span> },
    { key: 'type', header: 'Classification', render: (row: Invoice) => <span className="text-gray-500 font-semibold text-xs">{row.type}</span> },
    { key: 'amount', header: 'Amount Due', render: (row: Invoice) => <span className="font-extrabold text-primary-950">{row.amount}</span> },
    { key: 'status', header: 'Billing Status', render: (row: Invoice) => (
        <Badge variant={row.status === 'Paid' ? 'success' : 'error'}>
          {row.status}
        </Badge>
      )
    },
    { key: 'actions', header: 'Actions', render: (row: Invoice) => (
        <div className="flex items-center gap-2">
          {row.status === 'Unpaid' ? (
            <Button variant="primary" size="sm" onClick={() => handlePayInvoice(row.id)} className="text-xs py-1 px-3">
              <CreditCard className="h-3.5 w-3.5 mr-1" /> Pay Now
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={() => simulateDownload(`Invoice_${row.id}`)} className="text-xs py-1 px-3">
              <Download className="h-3.5 w-3.5 text-gray-400" /> PDF
            </Button>
          )}
        </div>
      )
    },
  ];

  const printableDocuments = [
    { name: 'Commercial Invoice Template', type: 'Customs compliance', description: 'Generated automatically from order HS codes.' },
    { name: 'DHL Express Shipping Label', type: 'Carrier AWB Label', description: 'Pre-formatted 4x6 thermal barcode labels.' },
    { name: 'US CBP Custom Declaration Form 7501', type: 'Customs declaration', description: 'Required for all US-inbound air freight consignments.' },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">Billing & Document Hub</h1>
          <p className="text-sm text-gray-500 font-medium">Download commercial invoices, export shipping label thermal sheets, and pay customs duties</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Invoice grid list */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <Card isHoverable={false} className="py-4 px-6 flex items-center justify-between">
            <div className="w-full sm:w-80 flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-100 rounded-xl">
              <Search className="h-4 w-4 text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Search invoice numbers or class..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                className="w-full text-xs font-semibold text-primary-950 bg-transparent border-0 outline-hidden focus:ring-0 placeholder:text-gray-400"
              />
            </div>
            <span className="text-xs text-gray-400 font-bold hidden sm:inline">PDF downloads generated with digital signature audits.</span>
          </Card>

          <Table columns={columns} data={filteredInvoices} emptyMessage="No invoices found." />
        </div>

        {/* Right: Printable custom document package list */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <Card isHoverable={false} className="flex flex-col gap-4">
            <h3 className="font-heading font-bold text-base text-primary-950 border-b border-gray-50 pb-2 flex items-center gap-1.5">
              <FileText className="h-4.5 w-4.5 text-primary-600" /> Compliance Print Center
            </h3>

            <div className="flex flex-col gap-4">
              {printableDocuments.map((doc, idx) => (
                <div key={idx} className="p-3.5 bg-gray-50 rounded-2xl border border-gray-100/50 flex flex-col gap-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-xs text-primary-950">{doc.name}</h4>
                      <span className="text-[10px] font-bold text-primary-500 uppercase mt-0.5 inline-block">{doc.type}</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-normal font-semibold">
                    {doc.description}
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => simulateDownload(doc.name)}
                    disabled={downloadingDoc === doc.name}
                    className="w-full mt-1 text-[11px] font-bold py-1.5"
                  >
                    {downloadingDoc === doc.name ? 'Generating PDF...' : 'Download Template'}
                    {downloadingDoc !== doc.name && <Download className="h-3.5 w-3.5 ml-1 text-gray-400" />}
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
};
