import React from 'react';
import { MOCK_RESOURCES } from '../../data/mockData';
import { FolderDown, Upload, FileText, Download } from 'lucide-react';

export const MentorResources: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Upload & Manage STEM Materials</h1>
          <p className="text-xs text-slate-500">Distribute flight telemetry specs, Python starter code, and CAD models</p>
        </div>
        <button className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-md bg-[#0B6B3A] text-white text-xs font-semibold hover:bg-[#08522C]">
          <Upload className="w-4 h-4" />
          <span>Upload New File</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs divide-y divide-slate-100">
        {MOCK_RESOURCES.map((res) => (
          <div key={res.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#0B6B3A] border border-emerald-100 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">{res.title}</h4>
                <p className="text-xs text-slate-500">{res.category} • File size: {res.fileSize} • Uploaded {res.dateAdded}</p>
              </div>
            </div>
            <button className="text-xs text-[#0B6B3A] font-semibold hover:underline">Edit Metadata →</button>
          </div>
        ))}
      </div>
    </div>
  );
};
