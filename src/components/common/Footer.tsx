import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { BRAND_INFO } from '../../constants/branding';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-[#0B6B3A] flex items-center justify-center text-white font-bold">
                <Plane className="w-5 h-5 transform -rotate-45" />
              </div>
              <div>
                <span className="font-extrabold text-xl text-white tracking-tight">ET STEM</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed pr-4">
              {BRAND_INFO.tagline} Empowering high school students with practical knowledge in aeronautics, flight hardware, AI, and robotics.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4 border-l-2 border-[#C89B3C] pl-2.5">
              Platform Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">About ET STEM</Link></li>
              <li><Link to="/programs" className="hover:text-emerald-400 transition-colors">STEM Programs</Link></li>
              <li><Link to="/admissions" className="hover:text-emerald-400 transition-colors">Explore Admissions</Link></li>
              <li><Link to="/gallery" className="hover:text-emerald-400 transition-colors">Innovation Gallery</Link></li>
              <li><Link to="/news" className="hover:text-emerald-400 transition-colors">Press & News Releases</Link></li>
              <li><Link to="/faqs" className="hover:text-emerald-400 transition-colors">Admissions FAQs</Link></li>
              <li><Link to="/login" className="hover:text-emerald-400 transition-colors">Portal Login</Link></li>
            </ul>
          </div>

          {/* Contact & HQ */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4 border-l-2 border-[#C89B3C] pl-2.5">
              Contact & HQ
            </h3>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                <span>{BRAND_INFO.hq}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-slate-200">{BRAND_INFO.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{BRAND_INFO.phone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} ET STEM. All Rights Reserved.</p>
          <div className="flex items-center space-x-6">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Academic Honor</span>
            <span className="hover:text-slate-300 cursor-pointer">Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
