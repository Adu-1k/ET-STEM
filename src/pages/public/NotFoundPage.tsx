import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16 space-y-4">
      <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-[#0B6B3A] border border-emerald-100 flex items-center justify-center">
        <Plane className="w-8 h-8 transform -rotate-45" />
      </div>
      <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">404 - Altitude Lost</h1>
      <p className="text-sm text-slate-500 max-w-md leading-relaxed">
        The page or flight parameter you requested could not be found within the Ethiopian Airlines STEM Portal index.
      </p>
      <Link
        to="/"
        className="inline-flex items-center space-x-2 text-xs font-bold text-white bg-[#0B6B3A] hover:bg-[#08522C] px-5 py-2.5 rounded-md shadow-2xs"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Platform Home</span>
      </Link>
    </div>
  );
};
