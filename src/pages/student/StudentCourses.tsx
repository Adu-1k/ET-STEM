import React from 'react';
import { MOCK_COURSES } from '../../data/mockData';
import { BookOpen, Clock, CheckCircle2 } from 'lucide-react';

export const StudentCourses: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Enrolled STEM Courses</h1>
          <p className="text-xs text-slate-500">Active coursework for Semester 1</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_COURSES.map((course) => (
          <div key={course.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-[#C89B3C] uppercase tracking-wider">{course.code}</span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">{course.title}</h3>
                <p className="text-xs text-slate-500 font-medium">Instructor: {course.instructor}</p>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                {course.status}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-600 font-medium">
                <span>Course Progress</span>
                <span>{course.progress}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-[#0B6B3A] h-2 rounded-full" style={{ width: `${course.progress}%` }} />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100">
              <span className="flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-[#0B6B3A]" />
                <span>{course.nextSession}</span>
              </span>
              <button className="font-semibold text-[#0B6B3A] hover:underline">Launch Lab Environment →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
