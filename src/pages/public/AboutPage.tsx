import React from 'react';
import { Target, CheckCircle2, Award, Users, Cpu, Lightbulb, Building2, BookOpen } from 'lucide-react';
import { PartnerLogo } from '../../components/common/PartnerLogo';
import { MOCK_PARTNERS } from '../../data/mockData';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-16 py-10">
      {/* Header Banner */}
      <div className="bg-[#0B6B3A] text-white py-16 px-4 sm:px-6 lg:px-8 rounded-b-2xl shadow-sm">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C] bg-white/10 px-3 py-1 rounded-md border border-white/20 inline-block">
            About the Program
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-4 tracking-tight">
            Ethiopian Airlines STEM Program
          </h1>
          <p className="text-base sm:text-lg text-emerald-100 max-w-3xl mt-3 leading-relaxed">
            Empowering high school scholars with hands-on technical education in programming, robotics, microcontrollers, artificial intelligence, and essential 21st-century skills.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* At a Glance Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0B6B3A] flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-extrabold text-slate-900">4 Cohorts</h4>
              <p className="text-xs text-slate-500 font-medium">Successfully Completed</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C89B3C] flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-extrabold text-slate-900">28 Scholars</h4>
              <p className="text-xs text-slate-500 font-medium">Selected Every Year</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0B6B3A] flex items-center justify-center shrink-0">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-extrabold text-slate-900">Technical Tracks</h4>
              <p className="text-xs text-slate-500 font-medium">Coding, Hardware & AI</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C89B3C] flex items-center justify-center shrink-0">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-extrabold text-slate-900">21st Century</h4>
              <p className="text-xs text-slate-500 font-medium">Problem-Solving & Teamwork</p>
            </div>
          </div>
        </div>

        {/* Overview & Key Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold text-[#0B6B3A] uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-md border border-emerald-200 inline-block">
              Program Overview
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              Nurturing Talent in Technology & Engineering
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              The <strong>ET STEM Program</strong> is a specialized technical initiative designed for high-achieving Grade 11 scholars. Each year, <strong>28 scholars</strong> are selected to participate in an intensive, project-based learning curriculum.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              With <strong>4 cohorts successfully completed</strong>, scholars gain practical experience through hands-on technical tracks in web development, Python programming, Arduino microcontrollers, robotics, and artificial intelligence.
            </p>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
                <Target className="w-5 h-5 text-[#0B6B3A]" />
                <span>Core Educational Focus Areas</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0B6B3A] shrink-0 mt-0.5" />
                  <span>Hands-on Web & Python Programming</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0B6B3A] shrink-0 mt-0.5" />
                  <span>Arduino Hardware & Sensor Circuits</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0B6B3A] shrink-0 mt-0.5" />
                  <span>Robotics & Autonomous Prototypes</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0B6B3A] shrink-0 mt-0.5" />
                  <span>Artificial Intelligence Fundamentals</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-sm space-y-6">
              <div className="flex items-center space-x-3 text-[#C89B3C]">
                <BookOpen className="w-6 h-6" />
                <h3 className="text-lg font-bold text-white">Program Highlights</h3>
              </div>

              <div className="space-y-4 text-xs text-slate-300">
                <div className="p-3 bg-slate-800 rounded-lg border border-slate-700">
                  <h4 className="font-bold text-white text-sm mb-1">Annual Scholar Selection</h4>
                  <p className="text-slate-300">Selects 28 Grade 11 scholars every year based on academic merit and passion for technology.</p>
                </div>

                <div className="p-3 bg-slate-800 rounded-lg border border-slate-700">
                  <h4 className="font-bold text-white text-sm mb-1">Project-Based Learning</h4>
                  <p className="text-slate-300">Students build functional software and hardware projects, putting theoretical concepts into practice.</p>
                </div>

                <div className="p-3 bg-slate-800 rounded-lg border border-slate-700">
                  <h4 className="font-bold text-white text-sm mb-1">4 Cohorts Completed</h4>
                  <p className="text-slate-300">Proven track record of graduating scholars equipped with technical and 21st-century problem-solving skills.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Backed By Section */}
        <div className="space-y-6 pt-4 border-t border-slate-200">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-bold text-[#C89B3C] uppercase tracking-wider">Institutional Support</span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">Backed by Leading Institutions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch max-w-4xl mx-auto">
            {MOCK_PARTNERS.map((partner) => (
              <PartnerLogo key={partner.id} partner={partner} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
