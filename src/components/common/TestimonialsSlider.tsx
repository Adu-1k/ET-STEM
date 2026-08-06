import React, { useState } from 'react';
import { Testimonial } from '../../types';
import { TestimonialCard } from './TestimonialCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TestimonialsSliderProps {
  testimonials: Testimonial[];
}

export const TestimonialsSlider: React.FC<TestimonialsSliderProps> = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Calculate max index depending on showing 3 items at a time
  // On desktop, index ranges from 0 to testimonials.length - 3
  const maxIndex = Math.max(0, testimonials.length - 3);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  return (
    <div className="space-y-6">
      {/* Slider Controls Bar */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-400 font-medium">
          Showing <span className="text-white font-bold">{currentIndex + 1}</span> - <span className="text-white font-bold">{Math.min(currentIndex + 3, testimonials.length)}</span> of <span className="text-[#C89B3C] font-bold">{testimonials.length}</span> Testimonials
        </p>
        <div className="flex items-center space-x-2">
          <button
            onClick={prevSlide}
            className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors"
            aria-label="Previous Testimonials"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors"
            aria-label="Next Testimonials"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Testimonials Cards Grid (Desktop: 3 visible, Mobile: 1 visible with smooth transition) */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out gap-6"
          style={{ transform: `translateX(-${currentIndex * (100 / 3 + 1.2)}%)` }}
        >
          {testimonials.map((t) => (
            <div key={t.id} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0">
              <TestimonialCard testimonial={t} />
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center items-center space-x-2 pt-2">
        {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'w-8 bg-[#C89B3C]' : 'w-2 bg-slate-700 hover:bg-slate-500'
            }`}
            aria-label={`Go to slide group ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
