import React, { useState } from 'react';
import { SectionHeader } from '../../components/common/SectionHeader';
import { ProgramCard } from '../../components/common/ProgramCard';
import { MOCK_PROGRAMS } from '../../data/mockData';
import { SlidersHorizontal, BookOpen, Code, Cpu, Bot, Rocket, Terminal } from 'lucide-react';

export const ProgramsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Foundational Skills',
    'Software & Web',
    'Robotics & Hardware',
    'AI & Emerging Tech'
  ];

  const filteredPrograms = selectedCategory === 'All'
    ? MOCK_PROGRAMS
    : MOCK_PROGRAMS.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-12 py-10">
      {/* Header Banner */}
      <div className="bg-[#0B6B3A] text-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C] bg-white/10 px-3 py-1 rounded-md border border-white/20 inline-block">
            Programs
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            STEM Innovation Programs
          </h1>
          <p className="text-base sm:text-lg text-emerald-100 max-w-3xl leading-relaxed">
            Hands-on technical programs designed to equip scholars with practical skills in 21st century skills, web development, Python programming, robotics, Arduino microcontrollers, mobile app development, artificial intelligence, and virtual reality.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          <SlidersHorizontal className="w-4 h-4 text-slate-400 mr-2" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#0B6B3A] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((prog) => (
            <ProgramCard key={prog.id} program={prog} />
          ))}
        </div>
      </div>
    </div>
  );
};
