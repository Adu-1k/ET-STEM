import React from 'react';
import { MOCK_ASSIGNMENTS } from '../../data/mockData';
import { FileCheck, Clock, CheckCircle2, Upload } from 'lucide-react';

export const StudentAssignments: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Projects & Submissions</h1>
          <p className="text-xs text-slate-500">Track ongoing and completed hands-on STEM projects</p>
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
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold text-slate-500">Max Score: {asg.maxScore}</span>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded ${
                    asg.status === 'Graded'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}
                >
                  {asg.status}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-600">
              <span className="flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>Due Date: {asg.dueDate}</span>
              </span>
              {asg.status === 'Pending' ? (
                <button className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-md bg-[#0B6B3A] text-white font-semibold hover:bg-[#08522C]">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Submit Lab File</span>
                </button>
              ) : (
                <div className="bg-slate-50 p-2.5 rounded-md border border-slate-200 text-slate-700 w-full sm:w-auto">
                  <span className="font-bold text-[#0B6B3A]">Score: {asg.score}</span>
                  {asg.feedback && <p className="text-[11px] text-slate-500 mt-1">{asg.feedback}</p>}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
