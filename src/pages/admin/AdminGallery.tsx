import React from 'react';
import { Plus } from 'lucide-react';

export const AdminGallery: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Innovation Hangar Gallery Management</h1>
          <p className="text-xs text-slate-500">Curate photos and video media from regional STEM labs</p>
        </div>
        <button className="inline-flex items-center space-x-1 px-4 py-2 bg-[#0B6B3A] text-white text-xs font-semibold rounded hover:bg-[#08522C]">
          <Plus className="w-4 h-4" />
          <span>Upload Media Asset</span>
        </button>
      </div>
      <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-xs text-slate-500">
        Gallery curation panel ready for media upload and categorization.
      </div>
    </div>
  );
};
