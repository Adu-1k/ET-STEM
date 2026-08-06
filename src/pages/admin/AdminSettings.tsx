import React from 'react';

export const AdminSettings: React.FC = () => {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-xl font-bold text-slate-900">System Configuration & Security Settings</h1>
        <p className="text-xs text-slate-500">Configure single sign-on parameters, database sync, and hub security</p>
      </div>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs text-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-sm">Platform Architecture Configuration</h3>
        <p className="text-slate-500">System operational status: All 6 regional hub connections active. Single Sign-On (SSO) operational.</p>
      </div>
    </div>
  );
};
