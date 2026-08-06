import React from 'react';
import { MOCK_CERTIFICATES } from '../../data/mockData';
import { Award, Download, ShieldCheck } from 'lucide-react';

export const StudentCertificates: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Verified STEM Certificates</h1>
          <p className="text-xs text-slate-500">Official digital credentials co-issued by Ethiopian Airlines Group</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_CERTIFICATES.map((cert) => (
          <div key={cert.id} className="bg-white p-6 rounded-xl border-2 border-slate-200 shadow-2xs space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#0B6B3A]/10 rounded-bl-full flex items-top justify-end p-3">
              <Award className="w-6 h-6 text-[#0B6B3A]" />
            </div>

            <div>
              <span className="text-[10px] font-bold text-[#C89B3C] uppercase tracking-wider">
                ID: {cert.certificateId}
              </span>
              <h3 className="text-base font-extrabold text-slate-900 mt-1">{cert.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{cert.issuer}</p>
            </div>

            <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-100 flex items-center justify-between text-xs">
              <span className="text-slate-700">Achieved Grade:</span>
              <span className="font-bold text-[#0B6B3A]">{cert.gradeAchieved}</span>
            </div>

            <div className="flex items-center justify-between text-xs pt-2">
              <span className="text-slate-400">Issue Date: {cert.issueDate}</span>
              <button className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#0B6B3A] text-white font-semibold rounded hover:bg-[#08522C]">
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
