import React from 'react';
import { PincodeChecker } from '@/components/shared/PincodeChecker';

export const Pincode: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">Pincode Serviceability</h1>
        <p className="text-sm text-gray-500 font-medium">Verify destination postal service coverage, active courier SLA routes, and COD availabilities</p>
      </div>

      <div className="w-full">
        <PincodeChecker variant="full" />
      </div>
    </div>
  );
};
