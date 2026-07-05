import React from 'react';
import { useAuthStore } from '@/store/authStore';
import { User, ShieldCheck, Mail, Building, FileText, CheckCircle2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export const Profile: React.FC = () => {
  const { user } = useAuthStore();

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">Company KYC & Profile</h1>
        <p className="text-sm text-gray-500 font-medium">Verify your corporate legal identity and inspect custom compliance statuses</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Card: KYC Verification Details */}
        <Card isHoverable={false} className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-gray-50 pb-4">
            <h3 className="font-heading font-extrabold text-base text-primary-950">Corporate Entity Details</h3>
            <Badge variant="success">Verified Profile</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <Building className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase">Legal Entity Name</span>
                <p className="text-sm font-bold text-primary-950 mt-1">{user?.companyName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase">Tax ID / EIN</span>
                <p className="text-sm font-bold text-primary-950 mt-1">EIN-9821-AWB-82</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase">Primary Administrator</span>
                <p className="text-sm font-bold text-primary-950 mt-1">{user?.name}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase">Registered Email</span>
                <p className="text-sm font-bold text-primary-950 mt-1">{user?.email}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Right Card: Compliance Status Overview */}
        <Card isHoverable={false} className="lg:col-span-4 flex flex-col gap-4">
          <h3 className="font-heading font-bold text-base text-primary-950 border-b border-gray-50 pb-2">
            Compliance Checklist
          </h3>

          <div className="flex flex-col gap-4 mt-2">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
              <div>
                <h4 className="font-bold text-xs text-primary-950">Incorporation Documents</h4>
                <p className="text-[10px] text-gray-400 mt-0.5">Approved on 2026-07-01</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
              <div>
                <h4 className="font-bold text-xs text-primary-950">Tax ID Validation</h4>
                <p className="text-[10px] text-gray-400 mt-0.5">Cleared via automated IRS API</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
              <div>
                <h4 className="font-bold text-xs text-primary-950">SLA Agreement Signed</h4>
                <p className="text-[10px] text-gray-400 mt-0.5">Customs clearance SLA guarantees active</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
