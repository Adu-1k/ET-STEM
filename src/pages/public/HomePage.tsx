import React from 'react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '../../components/common/SectionHeader';
import { ProgramCard } from '../../components/common/ProgramCard';
import { NewsCard } from '../../components/common/NewsCard';
import { TestimonialsSlider } from '../../components/common/TestimonialsSlider';
import { PartnerLogo } from '../../components/common/PartnerLogo';
import { HeroSlider } from '../../components/common/HeroSlider';
import { MOCK_PROGRAMS, MOCK_NEWS, MOCK_TESTIMONIALS, MOCK_PARTNERS } from '../../data/mockData';
import { ArrowRight, Award, Users, BookOpen, Sparkles } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-16 pb-16">
      {/* 4-Slide Hero Section */}
      <HeroSlider />

      {/* Flagship Academic Tracks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <SectionHeader
          badge="Programs"
          title="ET STEM Innovation Programs"
          subtitle="Explore our hands-on technical programs in programming, robotics, artificial intelligence, and 21st-century innovation."
          action={
            <Link
              to="/programs"
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#0B6B3A] hover:underline"
            >
              <span>View All Programs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_PROGRAMS.slice(0, 3).map((prog) => (
            <ProgramCard key={prog.id} program={prog} showOutcomes={false} />
          ))}
        </div>
      </section>

      {/* About ET STEM Snippet Section */}
      <section className="bg-slate-50 border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0B6B3A] bg-emerald-50 px-3 py-1 rounded-md border border-emerald-200 inline-block">
                About ET STEM
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Empowering Ethiopia's Next Generation of Technical Leaders
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                The ET STEM Program selects <strong>28 high-achieving Grade 11 scholars each year</strong> for an intensive, project-based technical learning experience. Having successfully completed <strong>4 cohorts</strong>, the program fosters critical thinking, programming, robotics, microcontrollers, and artificial intelligence skills.
              </p>
              
              {/* Highlight Badges */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0B6B3A]/10 text-[#0B6B3A] flex items-center justify-center shrink-0 font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-extrabold text-slate-900">4 Cohorts</h4>
                    <p className="text-xs text-slate-500">Completed Successfully</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-[#C89B3C]/10 text-[#C89B3C] flex items-center justify-center shrink-0 font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-extrabold text-slate-900">28 Scholars</h4>
                    <p className="text-xs text-slate-500">Selected Each Year</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center space-x-2 bg-[#0B6B3A] hover:bg-[#09542e] text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-lg shadow-xs transition-colors"
                >
                  <span>Read More About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Card Visual */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center space-x-3 text-[#0B6B3A]">
                <Sparkles className="w-6 h-6" />
                <h3 className="text-lg font-bold text-slate-900">Key Pillars of ET STEM</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-7 h-7 rounded-full bg-emerald-100 text-[#0B6B3A] flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Hands-on Technical Modules</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Focusing on web development, Python programming, robotics, Arduino microcontrollers, and AI.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-7 h-7 rounded-full bg-amber-100 text-[#C89B3C] flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">21st Century Skills</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Building critical thinking, problem-solving, team collaboration, and communication skills.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-7 h-7 rounded-full bg-emerald-100 text-[#0B6B3A] flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Selective Grade 11 Cohort</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Rigorous merit-based intake bringing together passionate high school innovators.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News & Announcements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Media & Announcements"
          title="Official Program News & Updates"
          subtitle="Latest official announcements and program updates from the ET STEM Program."
          action={
            <Link
              to="/news"
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#0B6B3A] hover:underline"
            >
              <span>View Newsroom Archive</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_NEWS.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Scholar & Mentor Testimonials */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Testimonials"
            title="Program Testimonials"
            subtitle="Hear feedback and experiences from our STEM scholars across different cohorts."
          />
          <TestimonialsSlider testimonials={MOCK_TESTIMONIALS} />
        </div>
      </section>

      {/* Institutional Partners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-bold text-[#C89B3C] uppercase tracking-wider">Institutional Ecosystem</span>
          <h3 className="text-xl font-bold text-slate-900 mt-1">Backed by Leading Institutions</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {MOCK_PARTNERS.map((partner) => (
            <PartnerLogo key={partner.id} partner={partner} />
          ))}
        </div>
      </section>
    </div>
  );
};
