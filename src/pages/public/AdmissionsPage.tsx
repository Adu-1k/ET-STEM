import React from 'react';
import {
  GraduationCap,
  CalendarX,
  FileCheck2,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Clock,
  Send,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdmissionsPage: React.FC = () => {
  return (
    <div className="space-y-12 py-10">
      {/* Header Banner */}
      <div className="bg-[#0B6B3A] text-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C] bg-white/10 px-3 py-1 rounded-md border border-white/20 inline-block">
            Official Admissions
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Admissions Overview
          </h1>
          <p className="text-base sm:text-lg text-emerald-100 max-w-3xl leading-relaxed">
            The ET STEM Program welcomes talented and motivated high school students with a strong interest in science, technology, engineering, and mathematics.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Admission Status Alert Box */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xs">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-amber-100 text-amber-800 rounded-xl shrink-0">
              <CalendarX className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-200/80 text-amber-900">
                  Admission Status: Closed
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-1">Admissions Are Currently Closed</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                Admissions are announced periodically through the Ministry of Education. The next application cycle will be announced through official channels of the Ministry of Education and ET STEM.
              </p>
            </div>
          </div>
          <div className="shrink-0 w-full sm:w-auto">
            <Link
              to="/faqs"
              className="inline-flex items-center justify-center space-x-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 px-4 py-2.5 rounded-lg shadow-2xs transition-colors"
            >
              <HelpCircle className="w-4 h-4 text-slate-500" />
              <span>Read Admissions FAQs</span>
            </Link>
          </div>
        </div>

        {/* Eligibility & Application Process */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Eligibility Criteria */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-emerald-50 text-[#0B6B3A] rounded-lg">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">Eligibility Requirements</h2>
                <p className="text-xs text-slate-500">Who can apply for admission</p>
              </div>
            </div>

            <ul className="space-y-4 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start space-x-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#0B6B3A] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900">Grade Level Requirement:</span> Finished Grade 11 as specified in the official admission announcement.
                </div>
              </li>
              <li className="flex items-start space-x-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#0B6B3A] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900">Strong Academic Record:</span> High performance, particularly in core STEM subjects (Physics, Mathematics, Chemistry, and Information Technology).
                </div>
              </li>
              <li className="flex items-start space-x-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#0B6B3A] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900">Demonstrated Passion:</span> High interest in science, technology, engineering, robotics, or innovation.
                </div>
              </li>
              <li className="flex items-start space-x-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#0B6B3A] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900">Complete Submissions:</span> Submission of all required application information, transcripts, and supporting documents.
                </div>
              </li>
            </ul>
          </div>

          {/* Application Process */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-amber-50 text-[#C89B3C] rounded-lg">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">Application Process</h2>
                <p className="text-xs text-slate-500">Official selection & enrollment stages</p>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start space-x-3.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0">1</span>
                <div>
                  <p className="font-semibold text-slate-900">Official Announcement</p>
                  <p className="text-slate-500 text-xs mt-0.5">The official admission announcement is published periodically.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0">2</span>
                <div>
                  <p className="font-semibold text-slate-900">Apply via MoE Platform</p>
                  <p className="text-slate-500 text-xs mt-0.5">Students submit applications through the Ministry of Education's designated platform.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0">3</span>
                <div>
                  <p className="font-semibold text-slate-900">Application Review</p>
                  <p className="text-slate-500 text-xs mt-0.5">Applications are thoroughly reviewed according to published merit criteria.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3.5 bg-emerald-50 p-3.5 rounded-xl border border-emerald-200">
                <span className="w-6 h-6 rounded-full bg-[#0B6B3A] text-white font-bold text-xs flex items-center justify-center shrink-0">4</span>
                <div>
                  <p className="font-semibold text-slate-900">Enrollment & Lab Selection</p>
                  <p className="text-slate-500 text-xs mt-0.5">Successful applicants receive official enrollment and lab schedule instructions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Note Disclaimer */}
        <div className="bg-slate-900 text-slate-200 p-6 rounded-2xl border border-slate-800 flex items-start space-x-4 text-xs sm:text-sm">
          <AlertCircle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-white text-sm">Important Note for Applicants</h4>
            <p className="leading-relaxed text-slate-300">
              Admission requirements, dates, and procedures are subject to the official announcement for each intake. Applicants should always refer to the latest published information before applying.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
