import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { StatCard } from '../../components/common/StatCard';
import { GraduationCap, BookOpen, ClipboardList, Award, Users, Plus, CheckCircle2 } from 'lucide-react';

export const MentorDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Mentor Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-[#0B6B3A] text-white p-6 md:p-8 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C89B3C] bg-white/10 px-2.5 py-1 rounded">
            Faculty Mentor Workspace
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">Welcome, {user?.name}</h1>
          <p className="text-xs sm:text-sm text-emerald-100 mt-1">
            {user?.department} • Badge #{user?.badgeNumber}
          </p>
        </div>
        <div className="shrink-0 flex items-center space-x-3">
          <button className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-900 bg-[#C89B3C] hover:bg-[#b08732] px-4 py-2.5 rounded-md shadow-xs">
            <Plus className="w-4 h-4" />
            <span>Create New Lab Assignment</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Assigned Scholars" value="120 Students" change="4 Cohorts" icon={GraduationCap} description="Across Bishoftu & Addis Hubs" />
        <StatCard label="Courses Instructed" value="2 Modules" change="Active" icon={BookOpen} description="Embedded Avionics & UAVs" />
        <StatCard label="Pending Submissions" value="18 Lab Reports" change="Needs Review" changeType="neutral" icon={ClipboardList} description="ARINC 429 C++ Decoders" />
        <StatCard label="Completed Reviews" value="48 Projects" change="Verified" icon={CheckCircle2} description="Hands-on Project Reviews" />
      </div>

      {/* Main Mentor Hub Table */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Upcoming Teaching Schedule</h3>
        <div className="space-y-3 text-xs">
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
            <div>
              <span className="font-bold text-[#0B6B3A] text-xs">Saturday, 09:00 AM (Addis Hangar Lab 3)</span>
              <h4 className="text-sm font-bold text-slate-900 mt-0.5">AV-301: Embedded Avionics & Microcontroller Interfacing</h4>
              <p className="text-slate-500">Topic: Oscilloscope Telemetry Debugging on ARM Cortex</p>
            </div>
            <span className="font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded border border-emerald-200">
              45 Students Expected
            </span>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
            <div>
              <span className="font-bold text-[#C89B3C] text-xs">Sunday, 02:00 PM (Bishoftu Drone Cage)</span>
              <h4 className="text-sm font-bold text-slate-900 mt-0.5">ROB-204: UAV Autopilot PID Flight Tuning</h4>
              <p className="text-slate-500">Topic: GPS Return-To-Home Fail-Safe Tests</p>
            </div>
            <span className="font-semibold text-amber-800 bg-amber-50 px-3 py-1 rounded border border-amber-200">
              30 Students Expected
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
