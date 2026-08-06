import React from 'react';
import { CheckCircle2, Clock, Rocket, GraduationCap, Award } from 'lucide-react';

export const Timeline: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'National Talent Scouting & Admissions',
      period: 'August - September',
      description: 'High school students across all 11 regional states & 2 chartered cities take the National Aviation STEM Aptitude Entrance Exam.',
      icon: GraduationCap,
      status: 'Completed',
    },
    {
      step: '02',
      title: 'Foundation Aviation & Micro-Controller Labs',
      period: 'October - December',
      description: 'Hands-on practical training in electronics soldering, C++ programming, microcontrollers, and CAD modeling at regional STEM Hubs.',
      icon: Clock,
      status: 'Completed',
    },
    {
      step: '03',
      title: 'Advanced Robotics & Flight Simulator Sprint',
      period: 'January - April',
      description: 'Teams build carbon-fiber drones, configure PID autopilot controllers, and test aircraft instrumentation in wind tunnel simulators.',
      icon: Rocket,
      status: 'In Progress',
    },
    {
      step: '04',
      title: 'National Drone & AI Capstone Grand Prix',
      period: 'May - June',
      description: 'Final project exhibition at Ethiopian Aviation University main campus, judged by Ethiopian Airlines senior aerospace directors.',
      icon: Award,
      status: 'Upcoming',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="relative border-l-2 border-[#0B6B3A]/30 ml-4 pl-6 space-y-8">
        {steps.map((item, idx) => {
          const IconComp = item.icon;
          return (
            <div key={idx} className="relative group">
              {/* Timeline dot */}
              <div className="absolute -left-[35px] top-0.5 w-7 h-7 rounded-full bg-white border-2 border-[#0B6B3A] flex items-center justify-center text-[#0B6B3A] shadow-xs">
                <IconComp className="w-3.5 h-3.5" />
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs hover:border-[#0B6B3A] transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-[#C89B3C] uppercase tracking-wider">
                    Phase {item.step} • {item.period}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      item.status === 'Completed'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : item.status === 'In Progress'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <h4 className="text-base font-bold text-slate-900 leading-snug">{item.title}</h4>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
