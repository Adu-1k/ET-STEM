import React from 'react';
import { MOCK_GRADES } from '../../data/mockData';
import { Award, FileText, Download } from 'lucide-react';

export const StudentGrades: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Academic Grades & Transcript</h1>
          <p className="text-xs text-slate-500">Official transcript issued by Ethiopian Aviation University</p>
        </div>
        <button className="inline-flex items-center space-x-2 text-xs font-semibold px-4 py-2 rounded-md bg-[#0B6B3A] text-white hover:bg-[#08522C]">
          <Download className="w-3.5 h-3.5" />
          <span>Download PDF Transcript</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-slate-100 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
            <tr>
              <th className="px-5 py-3.5">Code</th>
              <th className="px-5 py-3.5">Course Name</th>
              <th className="px-5 py-3.5">Semester</th>
              <th className="px-5 py-3.5">Credits</th>
              <th className="px-5 py-3.5">Score</th>
              <th className="px-5 py-3.5">Grade</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_GRADES.map((g) => (
              <tr key={g.id} className="hover:bg-slate-50">
                <td className="px-5 py-3.5 font-bold text-[#C89B3C]">{g.courseCode}</td>
                <td className="px-5 py-3.5 font-semibold text-slate-900">{g.courseName}</td>
                <td className="px-5 py-3.5 text-slate-500">{g.semester}</td>
                <td className="px-5 py-3.5 font-medium">{g.credits}</td>
                <td className="px-5 py-3.5 font-medium">{g.score}%</td>
                <td className="px-5 py-3.5 font-bold text-[#0B6B3A]">{g.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
