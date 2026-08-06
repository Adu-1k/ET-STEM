import React from 'react';
import { MOCK_PROGRAMS } from '../../data/mockData';
import { Plus } from 'lucide-react';

export const AdminPrograms: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">STEM Programs & Curricula Management</h1>
          <p className="text-xs text-slate-500">Configure academic tracks, capacity limits, and hub offerings</p>
        </div>
        <button className="inline-flex items-center space-x-1 px-4 py-2 bg-[#0B6B3A] text-white text-xs font-semibold rounded hover:bg-[#08522C]">
          <Plus className="w-4 h-4" />
          <span>Create New Track</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_PROGRAMS.map((p) => (
          <div key={p.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
            <span className="text-xs font-bold text-[#C89B3C] uppercase">{p.category}</span>
            <h3 className="text-base font-bold text-slate-900">{p.title}</h3>
            <p className="text-xs text-slate-500">{p.shortDesc}</p>
            <div className="text-xs text-slate-700 font-semibold border-t pt-2 flex justify-between">
              <span>Capacity: {p.enrolledStudents} / {p.capacity} Enrolled</span>
              <button className="text-[#0B6B3A]">Edit Syllabus →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
