import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Save } from 'lucide-react';

export const MentorSettings: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-xl font-bold text-slate-900">Faculty Account Settings</h1>
        <p className="text-xs text-slate-500">Manage mentor credentials and lab schedule preferences</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-6 text-xs">
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">Faculty Identification</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Full Legal Name</label>
              <input type="text" defaultValue={user?.name} className="w-full p-2.5 border border-slate-200 rounded-md bg-slate-50" />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Employee Badge Number</label>
              <input type="text" defaultValue={user?.badgeNumber} disabled className="w-full p-2.5 border border-slate-200 rounded-md bg-slate-100 text-slate-500" />
            </div>
          </div>
        </div>

        <button className="inline-flex items-center space-x-2 text-xs font-bold text-white bg-[#0B6B3A] px-5 py-2.5 rounded-md hover:bg-[#08522C]">
          <Save className="w-4 h-4" />
          <span>Save Profile Changes</span>
        </button>
      </div>
    </div>
  );
};
