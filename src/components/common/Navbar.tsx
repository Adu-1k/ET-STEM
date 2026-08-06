import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plane, Menu, X, ArrowRight, Shield, Award, UserCheck, LayoutDashboard } from 'lucide-react';
import { BRAND_INFO } from '../../constants/branding';
import { useAuth } from '../../hooks';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, role } = useAuth();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'News & Media', path: '/news' },
    { name: 'FAQs', path: '/faqs' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Main Corporate Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Identity */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-11 h-11 rounded-lg bg-[#0B6B3A] flex items-center justify-center text-white shadow-md relative overflow-hidden group-hover:bg-[#08522C] transition-colors">
              <Plane className="w-6 h-6 transform -rotate-45" />
              <div className="absolute top-0 right-0 w-3 h-3 bg-[#C89B3C] rounded-bl" />
            </div>
            <div>
              <span className="font-extrabold text-2xl text-[#0B6B3A] tracking-tight">ET STEM</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-[#0B6B3A] relative py-2 ${
                  isActive(link.path)
                    ? 'text-[#0B6B3A] font-semibold border-b-2 border-[#0B6B3A]'
                    : 'text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden lg:flex items-center space-x-3">
            {user && role !== 'guest' ? (
              <Link
                to={`/${role}/dashboard`}
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-white bg-[#0B6B3A] hover:bg-[#08522C] px-4 py-2.5 rounded-md shadow-xs transition-colors"
              >
                <LayoutDashboard className="w-4 h-4 text-[#C89B3C]" />
                <span>My Dashboard ({user.name.split(' ')[0]})</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3.5 py-2.5 rounded-md transition-colors border border-slate-200"
              >
                <UserCheck className="w-4 h-4 text-[#0B6B3A]" />
                <span>Portal Login</span>
              </Link>
            )}
            <Link
              to="/admissions"
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-4 py-2.5 rounded-md transition-colors"
            >
              <span>Admissions</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C89B3C]" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-md text-base font-medium ${
                isActive(link.path)
                  ? 'bg-emerald-50 text-[#0B6B3A] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-slate-200 flex flex-col space-y-2">
            {user && role !== 'guest' ? (
              <Link
                to={`/${role}/dashboard`}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-md text-sm font-semibold text-white bg-[#0B6B3A] hover:bg-[#08522C]"
              >
                My Dashboard ({user.name})
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-md text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200"
              >
                Portal Login
              </Link>
            )}
            <Link
              to="/admissions"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-md text-sm font-semibold text-slate-800 bg-amber-50 hover:bg-amber-100 border border-amber-200"
            >
              Admissions
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
