import React from 'react';
import { StatCard } from '../../components/common/StatCard';
import { TrendingUp, Award, Users, Download } from 'lucide-react';

export const AdminReports: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">National Directorate Analytics & Impact Reports</h1>
          <p className="text-xs text-slate-500">Key performance metrics, regional distribution, and gender equity stats</p>
        </div>
        <button className="inline-flex items-center space-x-1 px-4 py-2 bg-[#0B6B3A] text-white text-xs font-semibold rounded hover:bg-[#08522C]">
          <Download className="w-4 h-4" />
          <span>Export Executive PDF</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="National Female Scholars" value="48.2%" change="Gender Equity Target" icon={Users} />
        <StatCard label="Avg STEM GPA" value="3.86" change="National Benchmark" icon={Award} />
        <StatCard label="Capstones Built" value="850 Drones/AI Models" change="2026 Season" icon={TrendingUp} />
      </div>
    </div>
  );
};
