import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { X, UserCheck, CheckCircle2 } from 'lucide-react';

interface RegisterMentorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RegisterMentorModal: React.FC<RegisterMentorModalProps> = ({ isOpen, onClose }) => {
  const { registerMentor } = useData();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dept: 'Avionics & Flight Hardware',
    hub: 'Bishoftu Aerospace Academy',
    count: '7 Scholars',
  });

  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    registerMentor(formData);
    setSuccessMsg(`Mentor "${formData.name}" successfully registered!`);

    setTimeout(() => {
      setSuccessMsg('');
      setFormData({
        name: '',
        email: '',
        phone: '',
        dept: 'Avionics & Flight Hardware',
        hub: 'Bishoftu Aerospace Academy',
        count: '7 Scholars',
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
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Register New Faculty Mentor</h3>
            <p className="text-xs text-slate-500">Assign aerospace engineer or university faculty to scholars</p>
          </div>
        </div>

        {successMsg ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#0B6B3A] mx-auto animate-bounce" />
            <p className="text-sm font-bold text-slate-900">{successMsg}</p>
            <p className="text-xs text-slate-500">System badge number assigned automatically.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Full Mentor Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Dr. Senait Gebremedhin"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="senait.g@ethiopianairlines.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Phone Number</label>
                <input
                  type="text"
                  placeholder="+251 91 888 9900"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Corporate Department / Specialization</label>
              <select
                value={formData.dept}
                onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A] bg-white"
              >
                <option value="Avionics & Flight Hardware">Avionics & Flight Hardware</option>
                <option value="Software & Cloud Engineering">Software & Cloud Engineering</option>
                <option value="Robotics & Control Systems">Robotics & Control Systems</option>
                <option value="AI & Machine Learning Research">AI & Machine Learning Research</option>
                <option value="Communications & 21st Century Skills">Communications & 21st Century Skills</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Assigned STEM Hub</label>
                <select
                  value={formData.hub}
                  onChange={(e) => setFormData({ ...formData, hub: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A] bg-white"
                >
                  <option value="Bishoftu Aerospace Academy">Bishoftu Aerospace Academy</option>
                  <option value="Addis Ababa Central Hub">Addis Ababa Central Hub</option>
                  <option value="Hawassa Regional STEM Center">Hawassa Regional STEM Center</option>
                  <option value="Dire Dawa Innovation Lab">Dire Dawa Innovation Lab</option>
                  <option value="Bahir Dar STEM Hub">Bahir Dar STEM Hub</option>
                  <option value="Mekelle Robotics Center">Mekelle Robotics Center</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Scholar Capacity</label>
                <input
                  type="text"
                  placeholder="e.g. 7 Scholars"
                  value={formData.count}
                  onChange={(e) => setFormData({ ...formData, count: e.target.value })}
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
                Register Mentor
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
