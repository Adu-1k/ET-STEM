import React from 'react';
import { MOCK_COURSES } from '../../data/mockData';
import { BookOpen, Users, Plus } from 'lucide-react';

export const MentorCourses: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Courses Instructed</h1>
          <p className="text-xs text-slate-500">Manage syllabus topics, lab schedules, and lecture materials</p>
        </div>
        <button className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-md bg-[#0B6B3A] text-white text-xs font-semibold hover:bg-[#08522C]">
          <Plus className="w-4 h-4" />
          <span>Add New Syllabus Module</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_COURSES.map((course) => (
          <div key={course.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-[#C89B3C] uppercase tracking-wider">{course.code}</span>
                <h3 className="text-base font-bold text-slate-900 mt-1">{course.title}</h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded border border-emerald-200">
                Active Track
              </span>
            </div>

            <div className="text-xs text-slate-600 space-y-1">
              <p>Total Lessons: {course.totalLessons} Modules</p>
              <p>Completed Lessons: {course.completedLessons} Modules</p>
              <p className="font-semibold text-[#0B6B3A]">Next Hangar Session: {course.nextSession}</p>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-100">
              <span className="text-slate-500">45 Enrolled High School Scholars</span>
              <button className="font-bold text-[#0B6B3A] hover:underline">Manage Gradebook →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
