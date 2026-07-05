import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UploadCloud, 
  FileSpreadsheet, 
  Check, 
  AlertTriangle, 
  ArrowRight, 
  ArrowLeft,
  Download,
  CheckCircle2,
  FileCheck,
  RefreshCw,
  Loader2
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Table } from '@/components/ui/Table';

/**
 * ====================================================
 * CLIENT-FACING EXPLANATION
 * ====================================================
 * Module: Bulk Shipment Upload
 * Client explanation: "Instead of manually typing shipment bookings, upload an excel or CSV order spreadsheet. Map your columns to our system fields, preview rows with validation warnings, and book thousands of cross-border shipments instantly."
 */

interface UploadRow {
  index: number;
  recipientName: string;
  country: string;
  pincode: string;
  weight: string;
  value: string;
  isValid: boolean;
  error?: string;
}

const mockParsedRows: UploadRow[] = [
  { index: 1, recipientName: 'John Watson', country: 'United Kingdom', pincode: 'EC1A 1BB', weight: '2.5', value: '120.00', isValid: true },
  { index: 2, recipientName: 'Marie Dupont', country: 'France', pincode: 'PARIS-75001', weight: '12.0', value: '310.00', isValid: true },
  { index: 3, recipientName: '', country: 'Germany', pincode: '10115', weight: '0.8', value: '45.00', isValid: false, error: 'Recipient Name cannot be empty' },
  { index: 4, recipientName: 'Kenji Sato', country: 'Japan', pincode: '', weight: '4.2', value: '180.00', isValid: false, error: 'Destination postal ZIP code is required' },
  { index: 5, recipientName: 'Bruce Wayne', country: 'United States', pincode: '90210', weight: 'invalid_wt', value: '95.00', isValid: false, error: 'Weight must be a numeric value' },
];

export const Bulk: React.FC = () => {
  const [step, setStep] = useState(1);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [mappings, setMappings] = useState<Record<string, string>>({
    recipientName: 'Customer Name',
    country: 'Destination Country',
    pincode: 'ZIP',
    weight: 'Weight KG',
    value: 'Declared Value',
  });

  const handleFileDrop = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFileName(file.name);
      setIsParsing(true);
      setTimeout(() => {
        setIsParsing(false);
        setStep(2);
      }, 1200);
    }
  };

  const handleMapConfirm = () => {
    setStep(3);
  };

  const handleBookBulk = () => {
    setStep(4);
  };

  const handleDownloadErrors = () => {
    const errorRows = mockParsedRows.filter(r => !r.isValid);
    const content = "Row,Field,Error\n" + errorRows.map(r => `${r.index},${r.error?.split(' ')[0]},"${r.error}"`).join("\n");
    const blob = new Blob([content], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bulk_upload_error_report.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const columns = [
    { key: 'index', header: 'Row', render: (row: UploadRow) => <span className="font-bold text-gray-400">{row.index}</span> },
    { key: 'recipientName', header: 'Recipient Name', render: (row: UploadRow) => <span className="font-semibold text-gray-700">{row.recipientName || <span className="text-red-500 italic">Missing</span>}</span> },
    { key: 'country', header: 'Country', render: (row: UploadRow) => <span className="text-gray-600 font-semibold">{row.country}</span> },
    { key: 'pincode', header: 'ZIP / Pincode', render: (row: UploadRow) => <span className="text-gray-700 font-semibold">{row.pincode || <span className="text-red-500 italic">Missing</span>}</span> },
    { key: 'weight', header: 'Weight (KG)', render: (row: UploadRow) => <span className="text-gray-700 font-semibold">{row.weight}</span> },
    { key: 'value', header: 'Declared Value ($)', render: (row: UploadRow) => <span className="font-extrabold text-primary-950">${row.value}</span> },
    { key: 'status', header: 'Validation Status', render: (row: UploadRow) => (
        <Badge variant={row.isValid ? 'success' : 'error'}>
          {row.isValid ? 'Pass' : 'Failed'}
        </Badge>
      )
    },
    { key: 'error', header: 'Error Diagnostics', render: (row: UploadRow) => (
        <span className="text-xs font-semibold text-red-600">
          {row.error || '-'}
        </span>
      )
    },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">Bulk Shipment Upload</h1>
        <p className="text-sm text-gray-500 font-medium">Upload CSV or Excel formats, align file columns, and automate bulk carrier bookings</p>
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Upload File */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex flex-col gap-4"
          >
            <Card isHoverable={false} className="border-2 border-dashed border-gray-200 rounded-3xl p-16 text-center bg-white/50 backdrop-blur-md flex flex-col items-center justify-center relative cursor-pointer group">
              <input
                type="file"
                accept=".csv,.xlsx"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={handleFileDrop}
              />
              {isParsing ? (
                <>
                  <Loader2 className="h-10 w-10 text-primary-600 animate-spin mb-4" />
                  <h3 className="font-heading font-extrabold text-lg text-primary-950">Parsing Order Spreadsheet...</h3>
                  <p className="text-xs text-gray-400 mt-1">Analyzing headers and resolving coordinate zones</p>
                </>
              ) : (
                <>
                  <UploadCloud className="h-12 w-12 text-gray-400 group-hover:text-primary-600 transition-colors mb-3" />
                  <h3 className="font-heading font-extrabold text-lg text-primary-950">Drag and drop your shipment spreadsheet</h3>
                  <p className="text-xs text-gray-400 mt-1">Accepts CSV, XLSX formats up to 25MB</p>
                  <Button variant="outline" size="sm" className="mt-4 pointer-events-none">
                    Select File
                  </Button>
                </>
              )}
            </Card>
          </motion.div>
        )}

        {/* Step 2: Columns Mapping */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex flex-col gap-6"
          >
            <Card isHoverable={false} className="flex flex-col gap-4">
              <div className="flex justify-between items-center border-b border-gray-50 pb-3">
                <div>
                  <h3 className="font-heading font-bold text-base text-primary-950 flex items-center gap-1.5">
                    <FileSpreadsheet className="h-4.5 w-4.5 text-primary-600" /> Header Column Mapping
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">Parsed file: <span className="font-bold text-gray-700">{fileName}</span></p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.keys(mappings).map((key) => (
                  <div key={key} className="flex items-center justify-between p-3.5 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="text-left">
                      <span className="text-xs font-bold text-gray-400 uppercase">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <p className="text-xs font-extrabold text-primary-950 mt-0.5">System Requirement</p>
                    </div>
                    <select
                      value={mappings[key]}
                      onChange={(e) => setMappings({ ...mappings, [key]: e.target.value })}
                      className="text-xs font-semibold px-3 py-2 bg-white border border-gray-200 rounded-xl outline-hidden focus:border-primary-500"
                    >
                      <option>{mappings[key]}</option>
                      <option>Customer Name</option>
                      <option>Destination Country</option>
                      <option>ZIP</option>
                      <option>Weight KG</option>
                      <option>Declared Value</option>
                    </select>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 justify-end border-t border-gray-50 pt-4 mt-2">
                <Button variant="outline" onClick={() => setStep(1)}>
                  <ArrowLeft className="h-4 w-4 mr-1" /> Re-upload
                </Button>
                <Button onClick={handleMapConfirm}>
                  Preview Validation <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Step 3: Validation & Preview */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex flex-col gap-6"
          >
            <Card isHoverable={false} className="py-4 px-6 flex flex-col sm:flex-row gap-4 items-center justify-between bg-amber-50/50 border-amber-200">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-left">
                  <h4 className="font-bold text-sm text-amber-950">Validation Diagnostic: 3 Rows Failed (Errors Detected)</h4>
                  <p className="text-xs text-amber-800">You must download the error report to rectify files, or check layout overrides.</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleDownloadErrors} className="text-amber-800 border-amber-200 hover:bg-amber-100/50">
                <Download className="h-4 w-4 mr-1" /> Download Error CSV
              </Button>
            </Card>

            <Table columns={columns} data={mockParsedRows} />

            <div className="flex gap-4 justify-end">
              <Button variant="outline" onClick={() => setStep(2)}>
                <ArrowLeft className="h-4 w-4 mr-1" /> Adjust Mappings
              </Button>
              <Button onClick={handleBookBulk} className="shadow-lg shadow-primary-500/20">
                Book Valid Consignments (2) <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 4: Success confirmation */}
        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center py-12 bg-white rounded-3xl border border-gray-100 shadow-xl"
          >
            <FileCheck className="h-16 w-16 text-emerald-500 mb-4 animate-bounce" />
            <h2 className="text-2xl font-bold font-heading text-primary-950">Bulk Bookings Successful</h2>
            <p className="text-sm text-gray-500 mt-1 max-w-sm leading-relaxed">
              2 valid shipments have been processed and dispatched to carrier manifests. 3 skipped rows were recorded.
            </p>
            <div className="flex gap-4 mt-6">
              <Button variant="outline" onClick={() => setStep(1)}>
                Upload Another File
              </Button>
              <Button onClick={() => setStep(1)}>
                View Shipments Ledger
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
