import React from 'react';
import { ClipboardList, CheckCircle2, XCircle, Calendar } from 'lucide-react';

export const MentorAttendance: React.FC = () => {
  const attendanceList = [
    { studentId: 'EAL-STEM-8921', name: 'Abebe Bikila Worku', status: 'Present', timeIn: '08:52 AM', lab: 'Addis Hangar Lab 3' },
    { studentId: 'EAL-STEM-8922', name: 'Tigist Alemu Demisse', status: 'Present', timeIn: '08:55 AM', lab: 'Addis Hangar Lab 3' },
    { studentId: 'EAL-STEM-8923', name: 'Yared Kebede Haile', status: 'Excused', timeIn: 'N/A', lab: 'Addis Hangar Lab 3' },
    { studentId: 'EAL-STEM-8924', name: 'Makeda Tadesse Gebre', status: 'Present', timeIn: '09:01 AM', lab: 'Addis Hangar Lab 3' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Attendance Tracker</h1>
          <p className="text-xs text-slate-500">Record weekend STEM lab and flight hangar workshop attendance</p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-3 py-2 rounded-md">
          <Calendar className="w-4 h-4 text-[#0B6B3A]" />
          <span>Session Date: August 5, 2026</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-slate-100 text-slate-600 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
            <tr>
              <th className="px-5 py-3.5">Student ID</th>
              <th className="px-5 py-3.5">Scholar Name</th>
              <th className="px-5 py-3.5">Lab Location</th>
              <th className="px-5 py-3.5">Check-In Time</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {attendanceList.map((row) => (
              <tr key={row.studentId} className="hover:bg-slate-50">
                <td className="px-5 py-3.5 font-bold text-[#C89B3C]">{row.studentId}</td>
                <td className="px-5 py-3.5 font-semibold text-slate-900">{row.name}</td>
                <td className="px-5 py-3.5 text-slate-500">{row.lab}</td>
                <td className="px-5 py-3.5 font-medium">{row.timeIn}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                      row.status === 'Present'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
