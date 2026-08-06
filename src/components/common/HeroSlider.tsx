import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, Award, GraduationCap, Sparkles, BookOpen, Users, Compass } from 'lucide-react';

interface SlideData {
  id: number;
  bgImage: string;
  badge: string;
  heading: string;
  subtitle: string;
  primaryBtn: { text: string; link: string };
  secondaryBtn: { text: string; link: string };
}

const SLIDES: SlideData[] = [
  {
    id: 1,
    bgImage: '/src/assets/images/hero_ethiopian_stem1_1785976766415.jpg',
    badge: 'Welcome to ET STEM',
    heading: 'Ethiopian Airlines STEM Program',
    subtitle: 'Inspiring the next generation of Ethiopian innovators through hands-on learning in programming, engineering, robotics, artificial intelligence, and aviation technology.',
    primaryBtn: { text: 'Learn More', link: '/about' },
    secondaryBtn: { text: 'Admissions', link: '/admissions' },
  },
  {
    id: 2,
    bgImage: '/src/assets/images/hero_ethiopian_stem2_1785976778596.jpg',
    badge: 'Hands-On Education',
    heading: 'Learn Through Innovation',
    subtitle: 'Develop practical skills through project-based learning, programming, engineering challenges, teamwork, and mentorship from experienced professionals.',
    primaryBtn: { text: 'Explore Programs', link: '/programs' },
    secondaryBtn: { text: 'View Gallery', link: '/gallery' },
  },
  {
    id: 3,
    bgImage: '/src/assets/images/hero_ethiopian_stem3_1785976790781.jpg',
    badge: 'Robotics & Avionics',
    heading: 'Explore Engineering and Emerging Technologies',
    subtitle: 'Gain hands-on experience in web development, Python programming, robotics, artificial intelligence, virtual reality, and aviation-related technologies.',
    primaryBtn: { text: 'Programs', link: '/programs' },
    secondaryBtn: { text: 'Student Projects', link: '/gallery' },
  },
  {
    id: 4,
    bgImage: '/src/assets/images/hero_ethiopian_stem4_1785976801531.jpg',
    badge: 'Empowering Youth',
    heading: "Building Tomorrow's Innovators",
    subtitle: 'Join a community of passionate students committed to solving real-world challenges through science, technology, engineering, and innovation.',
    primaryBtn: { text: 'About the Program', link: '/about' },
    secondaryBtn: { text: 'Latest News', link: '/news' },
  },
];

const HERO_STATS = [
  { value: '4 Cohorts', label: 'Completed' },
  { value: 'Project-Based', label: 'Hands-On Learning' },
  { value: 'National', label: 'Student Program' },
  { value: 'Industry', label: 'Mentorship' },
];

export const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  useEffect(() => {
    if (!isHovered) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 6000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, currentSlide]);

  return (
    <section 
      className="relative bg-slate-950 text-white min-h-[580px] lg:min-h-[640px] flex flex-col justify-between overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Images */}
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background image with overlay */}
          <img
            src={slide.bgImage}
            alt={slide.heading}
            className="w-full h-full object-cover object-center"
          />
          {/* Gradient Overlay for high legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/30" />
        </div>
      ))}

      {/* Slide Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 w-full my-auto">
        <div className="max-w-3xl space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-emerald-500/20 border border-emerald-400/30 backdrop-blur-xs px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-300">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>{SLIDES[currentSlide].badge}</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
            {SLIDES[currentSlide].heading}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal max-w-2xl">
            {SLIDES[currentSlide].subtitle}
          </p>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              to={SLIDES[currentSlide].primaryBtn.link}
              className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold text-slate-900 bg-[#C89B3C] hover:bg-[#b08732] px-6 py-3.5 rounded-md shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <span>{SLIDES[currentSlide].primaryBtn.text}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={SLIDES[currentSlide].secondaryBtn.link}
              className="inline-flex items-center space-x-2 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 px-6 py-3.5 rounded-md backdrop-blur-xs transition-all"
            >
              <span>{SLIDES[currentSlide].secondaryBtn.text}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Controls & Indicators */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between pb-6">
        {/* Indicators */}
        <div className="flex items-center space-x-2">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-[#C89B3C]' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Previous / Next Chevron Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={prevSlide}
            className="p-2.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-white hover:bg-slate-800 transition-colors"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="p-2.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-white hover:bg-slate-800 transition-colors"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Hero Statistics Bar */}
      <div className="relative z-20 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center sm:text-left divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
            {HERO_STATS.map((stat, idx) => (
              <div key={idx} className={`${idx > 0 ? 'pt-4 sm:pt-0 sm:pl-6' : ''}`}>
                <p className="text-xl sm:text-2xl font-extrabold text-[#C89B3C] tracking-tight">{stat.value}</p>
                <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
