import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Plane, Shield } from 'lucide-react';
import { BRAND_INFO } from '../constants/branding';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100 font-sans">
      <div className="flex-1 flex flex-col justify-center items-center p-4 sm:p-6">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <Link to="/" className="inline-flex items-center space-x-3 group">
              <div className="w-12 h-12 rounded-xl bg-[#0B6B3A] text-white flex items-center justify-center font-bold shadow-lg group-hover:bg-[#08522C] transition-colors">
                <Plane className="w-7 h-7 transform -rotate-45" />
              </div>
            </Link>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">ET STEM</h1>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C89B3C]">
              PORTAL SINGLE SIGN-ON
            </p>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              Secure authentication for registered scholars, faculty mentors, and administrators.
            </p>
          </div>

          <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-200">
            <Outlet />
          </div>

          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-1.5 text-xs text-slate-400">
              <Shield className="w-3.5 h-3.5 text-[#0B6B3A]" />
              <span>Protected Portal Access</span>
            </div>
            <p className="text-[11px] text-slate-500">
              © {new Date().getFullYear()} ET STEM. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
