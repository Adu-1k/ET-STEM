import React from 'react';
import { SectionHeader } from '../../components/common/SectionHeader';
import { NewsCard } from '../../components/common/NewsCard';
import { MOCK_NEWS } from '../../data/mockData';

export const NewsPage: React.FC = () => {
  return (
    <div className="space-y-12 py-10">
      <div className="bg-[#0B6B3A] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C] bg-white/10 px-3 py-1 rounded-md border border-white/20">
            Press & Announcements
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-4 tracking-tight">
            Newsroom & Press Releases
          </h1>
          <p className="text-base sm:text-lg text-emerald-100 max-w-3xl mt-3 leading-relaxed">
            Official updates regarding regional hub expansion, drone competition results, and university partnerships.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_NEWS.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};
