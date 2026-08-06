import React, { useState } from 'react';
import { useData } from '../../hooks';
import { getStatusBadgeStyle } from '../../utils';
import { CheckCircle2, XCircle, Clock, UserPlus } from 'lucide-react';

export const AdminAdmissions: React.FC = () => {
  const { applicants, updateApplicantStatus, addApplicant } = useData();

  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    school: '',
    region: 'Addis Ababa',
    mathScore: '90%',
    physicsScore: '90%',
    cohort: 'Cohort 4 (2026)',
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    addApplicant(formData);
    setFormData({
      name: '',
      email: '',
      phone: '',
      school: '',
      region: 'Addis Ababa',
      mathScore: '90%',
      physicsScore: '90%',
      cohort: 'Cohort 4 (2026)',
    });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">National Admissions & Applicant Review</h1>
          <p className="text-xs text-slate-500">
            Review high school transcripts and entrance exam scores for the 2026/2027 cohort ({applicants.length} Total Applicants)
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#0B6B3A] text-white text-xs font-bold rounded-lg hover:bg-[#08522C] transition-colors shrink-0"
        >
          <UserPlus className="w-4 h-4" />
          <span>{showAddForm ? 'Close Form' : '+ Add Candidate Application'}</span>
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddSubmit} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 text-xs animate-in fade-in duration-200">
          <h3 className="font-bold text-slate-900 border-b border-slate-200 pb-2">Manual Application Submission</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Applicant Name *</label>
              <input
                type="text"
                required
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-2 border rounded bg-white"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Email *</label>
              <input
                type="email"
                required
                placeholder="Email address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-2 border rounded bg-white"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Phone Number</label>
              <input
                type="text"
                placeholder="+251..."
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full p-2 border rounded bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">High School</label>
              <input
                type="text"
                placeholder="School Name"
                value={formData.school}
                onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                className="w-full p-2 border rounded bg-white"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Region</label>
              <select
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                className="w-full p-2 border rounded bg-white"
              >
                <option value="Addis Ababa">Addis Ababa</option>
                <option value="Sidama">Sidama</option>
                <option value="Oromia">Oromia</option>
                <option value="Amhara">Amhara</option>
                <option value="Tigray">Tigray</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Math Score</label>
              <input
                type="text"
                value={formData.mathScore}
                onChange={(e) => setFormData({ ...formData, mathScore: e.target.value })}
                className="w-full p-2 border rounded bg-white"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Physics Score</label>
              <input
                type="text"
                value={formData.physicsScore}
                onChange={(e) => setFormData({ ...formData, physicsScore: e.target.value })}
                className="w-full p-2 border rounded bg-white"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button type="submit" className="px-5 py-2 bg-[#0B6B3A] text-white font-bold rounded hover:bg-[#08522C]">
              Submit Application
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="p-4 bg-slate-50 border-b border-slate-200 font-bold text-xs text-slate-900 flex justify-between items-center">
          <span>Admissions Candidate Evaluation Pipeline</span>
          <span className="text-slate-500 font-normal">Auto-registers scholar upon Acceptance</span>
        </div>

        <div className="divide-y divide-slate-100">
          {applicants.map((app) => (
            <div key={app.id} className="p-4 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-900 text-sm">{app.name}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-extrabold flex items-center space-x-1 ${
                      app.status === 'Accepted'
                        ? 'bg-emerald-100 text-[#0B6B3A]'
                        : app.status === 'Rejected'
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {app.status === 'Accepted' && <CheckCircle2 className="w-3 h-3" />}
                    {app.status === 'Rejected' && <XCircle className="w-3 h-3" />}
                    {app.status === 'Under Review' && <Clock className="w-3 h-3" />}
                    <span>{app.status}</span>
                  </span>
                </div>

                <p className="text-slate-500">
                  {app.school} ({app.region}) • Applied: {app.appliedDate}
                </p>

                <div className="flex items-center space-x-3 pt-1 text-[11px] font-semibold text-slate-700">
                  <span className="bg-slate-100 px-2 py-0.5 rounded">Math: {app.mathScore}</span>
                  <span className="bg-slate-100 px-2 py-0.5 rounded">Physics: {app.physicsScore}</span>
                  <span className="text-slate-400">Email: {app.email}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                {app.status !== 'Accepted' && (
                  <button
                    onClick={() => updateApplicantStatus(app.id, 'Accepted')}
                    className="px-3 py-1.5 bg-[#0B6B3A] text-white font-bold rounded hover:bg-[#08522C] transition-colors"
                  >
                    Accept & Register Scholar
                  </button>
                )}
                {app.status !== 'Rejected' && (
                  <button
                    onClick={() => updateApplicantStatus(app.id, 'Rejected')}
                    className="px-3 py-1.5 border border-slate-200 text-slate-600 font-bold rounded hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-colors"
                  >
                    Reject
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
