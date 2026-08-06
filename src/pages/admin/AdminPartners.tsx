import React from 'react';
import { MOCK_PARTNERS } from '../../data/mockData';

export const AdminPartners: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-xl font-bold text-slate-900">Institutional Partners & Sponsors</h1>
        <p className="text-xs text-slate-500">Government ministries, Boeing, Airbus Foundation, and university affiliations</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_PARTNERS.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded-xl border border-slate-200 text-xs">
            <h4 className="font-bold text-slate-900">{p.name}</h4>
            <p className="text-slate-500">{p.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
