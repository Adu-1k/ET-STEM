import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Phone, MapPin, GraduationCap, Calendar, ShieldCheck, Award } from 'lucide-react';

export const StudentProfile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-6">
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 pb-6 border-b border-slate-200">
          <div className="w-20 h-20 rounded-full bg-[#0B6B3A] text-white flex items-center justify-center text-2xl font-bold border-4 border-emerald-100 shadow-xs">
            {user?.name.charAt(0)}
          </div>
          <div className="text-center sm:text-left space-y-1">
            <h1 className="text-2xl font-bold text-slate-900">{user?.name}</h1>
            <p className="text-xs font-semibold text-[#0B6B3A]">{user?.enrolledProgram}</p>
            <p className="text-xs text-slate-500">Student ID: {user?.studentId} • {user?.hubLocation}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700">
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">Academic Profile</h3>
            <p className="flex justify-between">
              <span className="text-slate-500">Enrolled Program:</span>
              <span className="font-semibold text-slate-900">{user?.enrolledProgram}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-slate-500">Regional STEM Hub:</span>
              <span className="font-semibold text-slate-900">{user?.hubLocation}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-slate-500">Batch Cohort:</span>
              <span className="font-semibold text-slate-900">Class of 2026</span>
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">Contact & Verification</h3>
            <p className="flex justify-between">
              <span className="text-slate-500">Official Email:</span>
              <span className="font-semibold text-slate-900">{user?.email}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-slate-500">Phone Number:</span>
              <span className="font-semibold text-slate-900">{user?.phone}</span>
            </p>
            <p className="flex justify-between">
              <span className="text-slate-500">Verification Status:</span>
              <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Verified Scholar
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
