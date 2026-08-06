import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Save, Bell, Lock, Shield } from 'lucide-react';

export const StudentSettings: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-xl font-bold text-slate-900">Student Account Settings</h1>
        <p className="text-xs text-slate-500">Manage notification preferences, security, and hub access</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-6 text-xs">
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">Profile Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Full Legal Name</label>
              <input type="text" defaultValue={user?.name} className="w-full p-2.5 border border-slate-200 rounded-md bg-slate-50" />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Student ID</label>
              <input type="text" defaultValue={user?.studentId} disabled className="w-full p-2.5 border border-slate-200 rounded-md bg-slate-100 text-slate-500" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">Notification Preferences</h3>
          <label className="flex items-center space-x-2">
            <input type="checkbox" defaultChecked className="rounded text-[#0B6B3A]" />
            <span>Email alerts for new lab assignments and grade releases</span>
          </label>
          <label className="flex items-center space-x-2">
            <input type="checkbox" defaultChecked className="rounded text-[#0B6B3A]" />
            <span>SMS reminders for weekend STEM Hangar workshops</span>
          </label>
        </div>

        <button className="inline-flex items-center space-x-2 text-xs font-bold text-white bg-[#0B6B3A] px-5 py-2.5 rounded-md hover:bg-[#08522C]">
          <Save className="w-4 h-4" />
          <span>Save Preferences</span>
        </button>
      </div>
    </div>
  );
};
