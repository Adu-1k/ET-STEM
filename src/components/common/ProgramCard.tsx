import React from 'react';
import { Link } from 'react-router-dom';
import { Program } from '../../types';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface ProgramCardProps {
  program: Program;
  showOutcomes?: boolean;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({ program, showOutcomes = true }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md hover:border-[#0B6B3A]/40 transition-all overflow-hidden flex flex-col group">
      {/* Program Header Graphic */}
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-[#0B6B3A] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-xs uppercase tracking-wider">
          {program.category}
        </div>
        {program.featured && (
          <div className="absolute top-3 right-3 bg-[#C89B3C] text-slate-900 text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-widest shadow-xs">
            Flagship Track
          </div>
        )}
      </div>

      {/* Program Details */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#0B6B3A] transition-colors leading-snug">
            {program.title}
          </h3>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed font-normal">
            {program.description || program.shortDesc}
          </p>
        </div>

        {/* Learning Outcomes */}
        {showOutcomes && (
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Core Outcomes</span>
            {program.outcomes.map((outcome, idx) => (
              <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0B6B3A] shrink-0 mt-0.5" />
                <span>{outcome}</span>
              </div>
            ))}
          </div>
        )}

        {/* Action Link */}
        <div className="pt-2">
          <Link
            to="/programs"
            className="w-full inline-flex items-center justify-center space-x-2 text-xs font-semibold px-4 py-2.5 rounded-md text-white bg-[#0B6B3A] hover:bg-[#08522C] transition-colors shadow-2xs"
          >
            <span>View Syllabus & Admissions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
