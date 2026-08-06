import React from 'react';
import { MOCK_RESOURCES } from '../../data/mockData';
import { FolderDown, Download, FileText, Code, Video } from 'lucide-react';

export const StudentResources: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">STEM Learning Resources</h1>
          <p className="text-xs text-slate-500">Official schematics, CAD starter files, and Boeing flight guides</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="divide-y divide-slate-100">
          {MOCK_RESOURCES.map((res) => (
            <div key={res.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#0B6B3A] border border-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{res.title}</h4>
                  <p className="text-xs text-slate-500">{res.category} • Added by {res.author} on {res.dateAdded}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-xs">
                <span className="text-slate-400 font-medium">{res.fileSize}</span>
                <button className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-md bg-[#0B6B3A] text-white font-semibold hover:bg-[#08522C] transition-colors">
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
