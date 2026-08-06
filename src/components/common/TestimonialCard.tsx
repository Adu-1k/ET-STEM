import React from 'react';
import { Testimonial } from '../../types';
import { Quote, User } from 'lucide-react';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <div className="bg-slate-800/90 p-6 rounded-xl border border-slate-700 shadow-xs flex flex-col justify-between h-full relative">
      <div>
        <Quote className="w-8 h-8 text-[#C89B3C]/40 mb-3" />
        <p className="text-sm text-slate-200 italic leading-relaxed mb-6 font-normal">
          "{testimonial.quote}"
        </p>
      </div>
      <div className="flex items-center space-x-3 pt-4 border-t border-slate-700/80">
        {testimonial.avatar ? (
          <img
            src={testimonial.avatar}
            alt={testimonial.authorName}
            className="w-10 h-10 rounded-full object-cover border-2 border-[#C89B3C]"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center shrink-0 text-[#C89B3C]">
            <User className="w-5 h-5" />
          </div>
        )}
        <div>
          <h4 className="text-xs font-bold text-white leading-tight">{testimonial.authorName}</h4>
          <p className="text-[11px] text-[#C89B3C] font-semibold mt-0.5">{testimonial.role}</p>
          <p className="text-[10px] text-slate-400 mt-0.5">{testimonial.schoolOrOrg} • {testimonial.batchYear}</p>
        </div>
      </div>
    </div>
  );
};
