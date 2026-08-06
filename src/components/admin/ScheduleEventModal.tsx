import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { X, Calendar, CheckCircle2 } from 'lucide-react';

interface ScheduleEventModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScheduleEventModal: React.FC<ScheduleEventModalProps> = ({ isOpen, onClose }) => {
  const { addEvent } = useData();

  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '10:00 AM - 01:00 PM',
    location: 'Addis Ababa Central Hub',
    category: 'Workshop' as const,
    organizer: 'ET STEM Directorate',
    isVirtual: false,
  });

  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.date) return;

    addEvent(formData);
    setSuccessMsg(`Event "${formData.title}" scheduled successfully!`);

    setTimeout(() => {
      setSuccessMsg('');
      setFormData({
        title: '',
        date: '',
        time: '10:00 AM - 01:00 PM',
        location: 'Addis Ababa Central Hub',
        category: 'Workshop',
        organizer: 'ET STEM Directorate',
        isVirtual: false,
      });
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-100 relative animate-in fade-in zoom-in-95 duration-200 my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#C89B3C] flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Schedule New STEM Event</h3>
            <p className="text-xs text-slate-500">Add workshops, exhibitions, or lab sessions</p>
          </div>
        </div>

        {successMsg ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#0B6B3A] mx-auto animate-bounce" />
            <p className="text-sm font-bold text-slate-900">{successMsg}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Event Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. National Robotics & Hardware Exhibition"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Date *</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Time Range</label>
                <input
                  type="text"
                  placeholder="e.g. 09:00 AM - 12:30 PM"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A] bg-white"
                >
                  <option value="Workshop">Workshop</option>
                  <option value="Exhibition">Exhibition</option>
                  <option value="Hackathon">Hackathon</option>
                  <option value="Guest Lecture">Guest Lecture</option>
                  <option value="Flight Simulator Lab">Flight Simulator Lab</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Location / Hub</label>
                <input
                  type="text"
                  placeholder="e.g. Bishoftu Aerospace Academy"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-end space-x-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 font-bold hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#0B6B3A] text-white font-bold rounded-lg hover:bg-[#08522C] shadow-xs"
              >
                Schedule Event
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
