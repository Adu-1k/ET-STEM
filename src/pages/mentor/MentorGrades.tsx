import React from 'react';
import { MOCK_ASSIGNMENTS } from '../../data/mockData';
import { Award, CheckCircle2, Edit3 } from 'lucide-react';

export const MentorGrades: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Grade Submissions & Feedback</h1>
          <p className="text-xs text-slate-500">Evaluate student lab reports, software code, and flight test benchmarks</p>
        </div>
      </div>

      <div className="space-y-4">
        {MOCK_ASSIGNMENTS.map((asg) => (
          <div key={asg.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-bold text-[#C89B3C] uppercase tracking-wider">{asg.courseTitle}</span>
                <h3 className="text-base font-bold text-slate-900">{asg.title}</h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">
                14 Submissions to Grade
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Max Score: {asg.maxScore}</span>
              <button className="inline-flex items-center space-x-1 px-3 py-1.5 bg-[#0B6B3A] text-white font-semibold rounded hover:bg-[#08522C]">
                <Edit3 className="w-3.5 h-3.5" />
                <span>Open Gradebook Interface</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
