import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { X, UserPlus, CheckCircle2 } from 'lucide-react';

interface RegisterStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RegisterStudentModal: React.FC<RegisterStudentModalProps> = ({ isOpen, onClose }) => {
  const { registerStudent } = useData();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    highSchool: '',
    region: 'Addis Ababa',
    hub: 'Addis Ababa Central Hub',
    program: 'Software Track',
    cohort: 'Cohort 4 (2026)',
  });

  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    registerStudent(formData);
    setSuccessMsg(`Student "${formData.name}" successfully registered!`);

    setTimeout(() => {
      setSuccessMsg('');
      setFormData({
        name: '',
        email: '',
        phone: '',
        highSchool: '',
        region: 'Addis Ababa',
        hub: 'Addis Ababa Central Hub',
        program: 'Software Track',
        cohort: 'Cohort 4 (2026)',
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
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#0B6B3A] flex items-center justify-center shrink-0">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Register New High School Scholar</h3>
            <p className="text-xs text-slate-500">Admit scholar to the ET STEM Program database</p>
          </div>
        </div>

        {successMsg ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#0B6B3A] mx-auto animate-bounce" />
            <p className="text-sm font-bold text-slate-900">{successMsg}</p>
            <p className="text-xs text-slate-500">System generated ID assigned automatically.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Full Scholar Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Samuel Yohannes Bekele"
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
                  placeholder="samuel.b@stem.ethiopianairlines.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Phone Number</label>
                <input
                  type="text"
                  placeholder="+251 91 234 5678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">High School</label>
                <input
                  type="text"
                  placeholder="Menelik II Senior Secondary"
                  value={formData.highSchool}
                  onChange={(e) => setFormData({ ...formData, highSchool: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Region</label>
                <select
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A] bg-white"
                >
                  <option value="Addis Ababa">Addis Ababa</option>
                  <option value="Oromia">Oromia</option>
                  <option value="Amhara">Amhara</option>
                  <option value="Sidama">Sidama</option>
                  <option value="Tigray">Tigray</option>
                  <option value="Dire Dawa">Dire Dawa</option>
                  <option value="Harari">Harari</option>
                  <option value="Somali">Somali</option>
                  <option value="SNNPR">SNNPR</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Assigned Regional STEM Hub</label>
              <select
                value={formData.hub}
                onChange={(e) => setFormData({ ...formData, hub: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A] bg-white"
              >
                <option value="Addis Ababa Central Hub">Addis Ababa Central Hub</option>
                <option value="Bishoftu Aerospace Academy">Bishoftu Aerospace Academy</option>
                <option value="Hawassa Regional STEM Center">Hawassa Regional STEM Center</option>
                <option value="Dire Dawa Innovation Lab">Dire Dawa Innovation Lab</option>
                <option value="Bahir Dar STEM Hub">Bahir Dar STEM Hub</option>
                <option value="Mekelle Robotics Center">Mekelle Robotics Center</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Technical Track</label>
                <select
                  value={formData.program}
                  onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A] bg-white"
                >
                  <option value="Software Track">Software Track (Web & Python)</option>
                  <option value="Hardware Track">Hardware Track (Arduino & Sensors)</option>
                  <option value="Robotics">Robotics & Motor Assembly</option>
                  <option value="AI & Data">AI & Data Analytics</option>
                  <option value="21st Century Skills">21st Century Skills</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Cohort Batch</label>
                <select
                  value={formData.cohort}
                  onChange={(e) => setFormData({ ...formData, cohort: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B6B3A] bg-white"
                >
                  <option value="Cohort 4 (2026)">Cohort 4 (2026)</option>
                  <option value="Cohort 3 (2025)">Cohort 3 (2025)</option>
                  <option value="Cohort 2 (2024)">Cohort 2 (2024)</option>
                  <option value="Cohort 1 (2023)">Cohort 1 (2023)</option>
                </select>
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
                Register Scholar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
