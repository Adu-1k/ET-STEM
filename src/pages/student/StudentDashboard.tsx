import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { StatCard } from '../../components/common/StatCard';
import { MOCK_COURSES, MOCK_ASSIGNMENTS, MOCK_EVENTS, MOCK_GRADES } from '../../data/mockData';
import { BookOpen, FileCheck, Award, Calendar, ArrowRight, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#0B6B3A] to-[#08522C] text-white p-6 md:p-8 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C89B3C] bg-white/10 px-2.5 py-1 rounded">
            Student Academic Workspace
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">Welcome back, {user?.name}!</h1>
          <p className="text-xs sm:text-sm text-emerald-100 mt-1">
            Enrolled in <span className="font-semibold text-white">{user?.enrolledProgram}</span> • {user?.hubLocation}
          </p>
        </div>
        <div className="shrink-0 flex items-center space-x-3">
          <Link
            to="/student/courses"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-900 bg-[#C89B3C] hover:bg-[#b08732] px-4 py-2.5 rounded-md shadow-xs"
          >
            <span>Continue Active Lab</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Enrolled Courses" value="3 Active" change="Semester 1" icon={BookOpen} description="Coding, hardware & AI tracks" />
        <StatCard label="Active Projects" value="2 Projects" change="In Progress" changeType="neutral" icon={FileCheck} description="Next due Aug 12" />
        <StatCard label="Completed Projects" value="4 Submitted" change="Track Progress" icon={Award} description="Verified Capstones" />
        <StatCard label="Upcoming Events" value="3 Scheduled" change="STEM Exhibition" icon={Calendar} description="Hands-on sessions" />
      </div>

      {/* Active Courses & Pending Assignments Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Courses */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">Current Course Modules</h3>
            <Link to="/student/courses" className="text-xs font-semibold text-[#0B6B3A] hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {MOCK_COURSES.map((course) => (
              <div key={course.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-[#C89B3C] uppercase tracking-wider">
                      {course.code} • {course.instructor}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mt-0.5">{course.title}</h4>
                  </div>
                  <span className="text-xs font-bold text-[#0B6B3A] bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100">
                    {course.progress}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-[#0B6B3A] h-2 rounded-full" style={{ width: `${course.progress}%` }} />
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Next: {course.nextSession}</span>
                  </span>
                  <span>{course.completedLessons} / {course.totalLessons} Lessons</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Pending Tasks */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              Upcoming Deadlines
            </h3>
            <div className="space-y-3">
              {MOCK_ASSIGNMENTS.map((asg) => (
                <div key={asg.id} className="p-3 rounded-lg border border-slate-100 bg-slate-50 text-xs space-y-1">
                  <div className="flex items-center justify-between font-semibold">
                    <span className="text-slate-900 truncate max-w-[180px]">{asg.title}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        asg.status === 'Graded'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {asg.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">{asg.courseTitle}</p>
                  <p className="text-[10px] text-slate-400">Due Date: {asg.dueDate}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
