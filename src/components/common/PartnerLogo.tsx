import React from 'react';
import { Partner } from '../../types';
import { Building2 } from 'lucide-react';

interface PartnerLogoProps {
  partner: Partner;
}

export const PartnerLogo: React.FC<PartnerLogoProps> = ({ partner }) => {
  return (
    <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl flex items-center justify-center text-center hover:bg-white hover:border-[#0B6B3A]/40 transition-all shadow-2xs group h-full">
      <div className="flex flex-col items-center justify-center space-y-2">
        <Building2 className="w-6 h-6 text-[#0B6B3A]/70 group-hover:text-[#0B6B3A] transition-colors" />
        <span className="text-xs sm:text-sm font-extrabold text-slate-800 tracking-wider uppercase group-hover:text-[#0B6B3A]">
          {partner.logoText}
        </span>
      </div>
    </div>
  );
};
