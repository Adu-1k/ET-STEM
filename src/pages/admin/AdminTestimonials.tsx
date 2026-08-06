import React from 'react';
import { MOCK_TESTIMONIALS } from '../../data/mockData';

export const AdminTestimonials: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-xl font-bold text-slate-900">Scholar & Mentor Impact Quotes</h1>
        <p className="text-xs text-slate-500">Approve and edit testimonials for public site display</p>
      </div>
      <div className="space-y-4">
        {MOCK_TESTIMONIALS.map((t) => (
          <div key={t.id} className="bg-white p-4 rounded-xl border border-slate-200 text-xs">
            <p className="italic text-slate-700 font-normal mb-2">"{t.quote}"</p>
            <p className="font-bold text-slate-900">{t.authorName} - <span className="text-[#0B6B3A]">{t.role}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
};
