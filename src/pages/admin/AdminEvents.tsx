import React from 'react';
import { useData, useModal } from '../../hooks';
import { Plus, Calendar, Trash2, MapPin, Clock } from 'lucide-react';
import { ScheduleEventModal } from '../../components/admin/ScheduleEventModal';

export const AdminEvents: React.FC = () => {
  const { events, deleteEvent } = useData();
  const eventModal = useModal(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">National STEM Events & Competitions</h1>
          <p className="text-xs text-slate-500">Schedule drone hackathons, hangar tours, and aerospace symposiums</p>
        </div>
        <button
          onClick={eventModal.openModal}
          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#0B6B3A] text-white text-xs font-bold rounded-lg hover:bg-[#08522C] transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>+ Schedule Event</span>
        </button>
      </div>

      <div className="space-y-4">
        {events.map((evt) => (
          <div
            key={evt.id}
            className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs hover:border-amber-200 transition-colors"
          >
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 text-[#C89B3C] flex items-center justify-center shrink-0 mt-0.5">
                <Calendar className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-[#C89B3C] uppercase text-[10px] tracking-wider bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                    {evt.category}
                  </span>
                  <span className="text-slate-500 font-semibold text-[11px]">{evt.date}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900">{evt.title}</h4>
                <div className="flex flex-wrap items-center gap-3 text-slate-500 text-[11px]">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{evt.time}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{evt.location}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={() => deleteEvent(evt.id)}
                className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors flex items-center space-x-1"
                title="Delete Event"
              >
                <Trash2 className="w-4 h-4" />
                <span className="text-[11px] font-semibold">Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <ScheduleEventModal isOpen={eventModal.isOpen} onClose={eventModal.closeModal} />
    </div>
  );
};
