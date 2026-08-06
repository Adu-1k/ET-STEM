import React, { useState } from 'react';
import { Image as ImageIcon, Sparkles, Filter } from 'lucide-react';

interface GalleryPhoto {
  id: string;
  title: string;
  cohort: string;
  year: string;
  category: string;
  url: string; // blank placeholder as requested for user replacement
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  // Cohort 1 (2023) - 6 photos
  { id: 'c1-1', title: 'Cohort 1 - Intro to Web Development Workshop', cohort: 'Cohort 1', year: '2023', category: 'Software Track', url: '' },
  { id: 'c1-2', title: 'Cohort 1 - Basic Circuit Design & Electronics', cohort: 'Cohort 1', year: '2023', category: 'Hardware Track', url: '' },
  { id: 'c1-3', title: 'Cohort 1 - Python Logic & Algorithm Fundamentals', cohort: 'Cohort 1', year: '2023', category: 'Software Track', url: '' },
  { id: 'c1-4', title: 'Cohort 1 - Arduino LED & Sensor Starter Kits', cohort: 'Cohort 1', year: '2023', category: 'Hardware Track', url: '' },
  { id: 'c1-5', title: 'Cohort 1 - Team Collaboration & Problem Solving', cohort: 'Cohort 1', year: '2023', category: 'Mentorship', url: '' },
  { id: 'c1-6', title: 'Cohort 1 - Final Term Project Showcase', cohort: 'Cohort 1', year: '2023', category: 'Capstone', url: '' },

  // Cohort 2 (2024) - 6 photos
  { id: 'c2-1', title: 'Cohort 2 - Microcontroller Programming Session', cohort: 'Cohort 2', year: '2024', category: 'Hardware Track', url: '' },
  { id: 'c2-2', title: 'Cohort 2 - Full-Stack React & Node Applications', cohort: 'Cohort 2', year: '2024', category: 'Software Track', url: '' },
  { id: 'c2-3', title: 'Cohort 2 - Robotics Chassis Assembly Lab', cohort: 'Cohort 2', year: '2024', category: 'Robotics', url: '' },
  { id: 'c2-4', title: 'Cohort 2 - Data Structures & Algorithmic Thinking', cohort: 'Cohort 2', year: '2024', category: 'Software Track', url: '' },
  { id: 'c2-5', title: 'Cohort 2 - Hands-On Sensor Calibration Lab', cohort: 'Cohort 2', year: '2024', category: 'Hardware Track', url: '' },
  { id: 'c2-6', title: 'Cohort 2 - Capstone Presentation & Certificate Day', cohort: 'Cohort 2', year: '2024', category: 'Capstone', url: '' },

  // Cohort 3 (2025) - 6 photos
  { id: 'c3-1', title: 'Cohort 3 - AI & Machine Learning Foundations', cohort: 'Cohort 3', year: '2025', category: 'AI & Data', url: '' },
  { id: 'c3-2', title: 'Cohort 3 - Autonomous Line-Following Robot Test', cohort: 'Cohort 3', year: '2025', category: 'Robotics', url: '' },
  { id: 'c3-3', title: 'Cohort 3 - Interactive Web Dashboard Development', cohort: 'Cohort 3', year: '2025', category: 'Software Track', url: '' },
  { id: 'c3-4', title: 'Cohort 3 - Embedded C++ & Microchip Tuning', cohort: 'Cohort 3', year: '2025', category: 'Hardware Track', url: '' },
  { id: 'c3-5', title: 'Cohort 3 - Technical Communication Workshop', cohort: 'Cohort 3', year: '2025', category: '21st Century Skills', url: '' },
  { id: 'c3-6', title: 'Cohort 3 - Regional Project Demonstration Day', cohort: 'Cohort 3', year: '2025', category: 'Capstone', url: '' },

  // Cohort 4 (2026) - 6 photos
  { id: 'c4-1', title: 'Cohort 4 - Scholar Orientation & Onboarding', cohort: 'Cohort 4', year: '2026', category: 'Onboarding', url: '' },
  { id: 'c4-2', title: 'Cohort 4 - Modern Web Technologies & UI Design', cohort: 'Cohort 4', year: '2026', category: 'Software Track', url: '' },
  { id: 'c4-3', title: 'Cohort 4 - Robotics Navigation & Obstacle Avoidance', cohort: 'Cohort 4', year: '2026', category: 'Robotics', url: '' },
  { id: 'c4-4', title: 'Cohort 4 - Applied Neural Networks & Computer Vision', cohort: 'Cohort 4', year: '2026', category: 'AI & Data', url: '' },
  { id: 'c4-5', title: 'Cohort 4 - Collaborative Agile Development Teams', cohort: 'Cohort 4', year: '2026', category: 'Mentorship', url: '' },
  { id: 'c4-6', title: 'Cohort 4 - Senior Capstone Exhibition', cohort: 'Cohort 4', year: '2026', category: 'Capstone', url: '' },
];

export const GalleryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredPhotos = activeTab === 'all'
    ? GALLERY_PHOTOS
    : GALLERY_PHOTOS.filter((p) => p.cohort.toLowerCase().replace(' ', '') === activeTab);

  return (
    <div className="space-y-8 py-6">
      {/* Header Banner */}
      <div className="bg-[#0B6B3A] text-white py-12 px-4 sm:px-6 lg:px-8 rounded-b-2xl shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C] bg-white/10 px-3 py-1 rounded-md border border-white/20 inline-block">
              Program Media
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold mt-3 tracking-tight">
              ET STEM Photo Gallery
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-2xl mt-2 leading-relaxed">
              Explore photography across all 4 cohorts of the ET STEM Program. Select a specific cohort or view all items together.
            </p>
          </div>
          <div className="bg-white/10 border border-white/20 p-3 rounded-xl text-center shrink-0">
            <span className="text-xl sm:text-2xl font-extrabold text-[#C89B3C] block">{filteredPhotos.length}</span>
            <span className="text-[11px] text-emerald-100 uppercase tracking-wider font-semibold">Photos Displayed</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Cohort Selection Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-[#0B6B3A]" />
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Filter Cohort:</span>
          </div>
          
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'all'
                  ? 'bg-[#0B6B3A] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              All Cohorts (24)
            </button>
            <button
              onClick={() => setActiveTab('cohort1')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'cohort1'
                  ? 'bg-[#0B6B3A] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              Cohort 1 (2023)
            </button>
            <button
              onClick={() => setActiveTab('cohort2')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'cohort2'
                  ? 'bg-[#0B6B3A] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              Cohort 2 (2024)
            </button>
            <button
              onClick={() => setActiveTab('cohort3')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'cohort3'
                  ? 'bg-[#0B6B3A] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              Cohort 3 (2025)
            </button>
            <button
              onClick={() => setActiveTab('cohort4')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'cohort4'
                  ? 'bg-[#0B6B3A] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              Cohort 4 (2026)
            </button>
          </div>
        </div>

        {/* Gallery Grid (Compact 4-column layout on desktop, 24 blank slots ready for image replacement) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {filteredPhotos.map((item, idx) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md hover:border-[#0B6B3A]/40 transition-all flex flex-col group"
            >
              {/* Image Area - White Blank Placeholder or Image if URL is present */}
              <div className="relative aspect-4/3 bg-white border-b border-slate-100 flex flex-col items-center justify-center p-3 text-center group-hover:bg-slate-50 transition-colors">
                {item.url ? (
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center space-y-1 text-slate-400">
                    <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-[#0B6B3A] group-hover:bg-emerald-50 transition-colors">
                      <ImageIcon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                      Blank Photo #{idx + 1}
                    </span>
                  </div>
                )}
                
                {/* Cohort Badge overlay */}
                <div className="absolute top-2 left-2">
                  <span className="text-[10px] font-extrabold text-[#0B6B3A] bg-emerald-50/90 backdrop-blur-xs px-2 py-0.5 rounded border border-emerald-200 shadow-2xs">
                    {item.cohort}
                  </span>
                </div>
              </div>

              {/* Title & Metadata */}
              <div className="p-3 bg-white flex flex-col justify-between flex-1">
                <h4 className="text-xs font-bold text-slate-800 line-clamp-2 leading-tight group-hover:text-[#0B6B3A] transition-colors">
                  {item.title}
                </h4>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 pt-2 border-t border-slate-100">
                  <span>{item.category}</span>
                  <span className="font-semibold text-slate-500">{item.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

