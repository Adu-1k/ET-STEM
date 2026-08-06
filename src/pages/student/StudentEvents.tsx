import React from 'react';
import { MOCK_EVENTS } from '../../data/mockData';
import { Calendar, MapPin, Users, CheckCircle } from 'lucide-react';

export const StudentEvents: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">STEM Competitions & Hangar Workshops</h1>
          <p className="text-xs text-slate-500">Upcoming events at Ethiopian Aviation University and regional hubs</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_EVENTS.map((evt) => (
          <div key={evt.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-start justify-between">
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-amber-50 text-[#C89B3C] border border-amber-200 uppercase tracking-wider">
                {evt.category}
              </span>
              <span className="text-xs text-slate-400 font-medium">{evt.registeredCount} Registered</span>
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900 leading-snug">{evt.title}</h3>
              <p className="text-xs text-slate-500 mt-1">Organized by {evt.organizer}</p>
            </div>

            <div className="space-y-1.5 text-xs text-slate-600 border-t border-b border-slate-100 py-3">
              <p className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-[#0B6B3A]" />
                <span>{evt.date} • {evt.time}</span>
              </p>
              <p className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#C89B3C]" />
                <span>{evt.location}</span>
              </p>
            </div>

            <button className="w-full text-center py-2.5 rounded-md bg-[#0B6B3A] text-white font-semibold text-xs hover:bg-[#08522C]">
              Register / Confirm Attendance
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
