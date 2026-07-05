import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Download,
  Info,
  Sparkles
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Table } from '@/components/ui/Table';

interface ComplianceDoc {
  id: string;
  name: string;
  type: string;
  shipmentId: string;
  complianceStatus: 'Approved' | 'Pending Review' | 'Required';
  lastUpdated: string;
}

const mockDocs: ComplianceDoc[] = [
  { id: 'DOC-8910', name: 'Commercial Invoice for SH-98124', type: 'Commercial Invoice', shipmentId: 'SH-98124', complianceStatus: 'Approved', lastUpdated: '2026-07-04' },
  { id: 'DOC-8902', name: 'Form 7501 Entry Summary', type: 'CBP Custom Dec', shipmentId: 'SH-98124', complianceStatus: 'Approved', lastUpdated: '2026-07-04' },
  { id: 'DOC-8894', name: 'Customs Value Declaration', type: 'Customs Form', shipmentId: 'SH-98119', complianceStatus: 'Required', lastUpdated: 'Not uploaded' },
  { id: 'DOC-8812', name: 'Certificate of Origin', type: 'COO Certification', shipmentId: 'SH-98112', complianceStatus: 'Pending Review', lastUpdated: '2026-06-30' },
];

export const Documents: React.FC = () => {
  const [docs, setDocs] = useState(mockDocs);
  const [successMsg, setSuccessMsg] = useState('');

  const handleUploadSimulate = (docId: string) => {
    setDocs(docs.map(doc => doc.id === docId ? { ...doc, complianceStatus: 'Pending Review' as const, lastUpdated: new Date().toISOString().split('T')[0] } : doc));
    setSuccessMsg('Compliance document uploaded. Custom verification scheduled.');
    setTimeout(() => setSuccessMsg(''), 2000);
  };

  const columns = [
    { key: 'name', header: 'Document Name', render: (row: ComplianceDoc) => (
        <span className="font-bold text-primary-950 flex items-center gap-2">
          <FileText className="h-4.5 w-4.5 text-primary-500 shrink-0" />
          {row.name}
        </span>
      )
    },
    { key: 'type', header: 'Document Type', render: (row: ComplianceDoc) => <span className="text-gray-500 font-semibold text-xs">{row.type}</span> },
    { key: 'shipmentId', header: 'Linked Shipment', render: (row: ComplianceDoc) => <span className="font-bold text-gray-700">{row.shipmentId}</span> },
    { key: 'lastUpdated', header: 'Last Updated', render: (row: ComplianceDoc) => <span className="text-gray-400 font-semibold">{row.lastUpdated}</span> },
    { key: 'complianceStatus', header: 'Compliance Verification', render: (row: ComplianceDoc) => {
        const variants: Record<ComplianceDoc['complianceStatus'], 'success' | 'warning' | 'error'> = {
          'Approved': 'success',
          'Pending Review': 'warning',
          'Required': 'error',
        };
        return <Badge variant={variants[row.complianceStatus]}>{row.complianceStatus}</Badge>;
      }
    },
    { key: 'actions', header: 'Actions', render: (row: ComplianceDoc) => (
        <div className="flex items-center gap-2">
          {row.complianceStatus === 'Required' ? (
            <Button variant="primary" size="sm" onClick={() => handleUploadSimulate(row.id)} className="text-xs py-1 px-3">
              <Upload className="h-3.5 w-3.5 mr-1" /> Upload PDF
            </Button>
          ) : (
            <Button variant="outline" size="sm" className="text-xs py-1 px-3 text-gray-500 hover:bg-gray-50">
              <Download className="h-3.5 w-3.5 mr-1 text-gray-400" /> Download
            </Button>
          )}
        </div>
      )
    },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">Customs & Compliance Center</h1>
        <p className="text-sm text-gray-500 font-medium">Verify harmonized tariff codes (HS codes), upload commercial invoices, and check custom clearance approvals</p>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl text-xs font-semibold">
          {successMsg}
        </div>
      )}

      {/* Info card */}
      <Card isHoverable={false} className="p-4 bg-primary-50/50 border border-primary-100 flex items-start gap-3">
        <Sparkles className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold text-sm text-primary-950">AI Document Harmonization Active</h4>
          <p className="text-xs text-primary-800 leading-relaxed mt-0.5">
            Airbeez automatically audits invoice values against harmonized customs records. Documents with correct HS-Codes are routed through green customs lanes.
          </p>
        </div>
      </Card>

      <Table columns={columns} data={docs} emptyMessage="No compliance records registered." />
    </div>
  );
};
