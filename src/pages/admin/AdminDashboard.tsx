import React, { useState } from 'react';
import { useAuth, useData, useModal } from '../../hooks';
import { StatCard } from '../../components/common/StatCard';
import {
  Users,
  GraduationCap,
  UserPlus,
  UserCheck,
  Newspaper,
  Calendar,
  Trash2,
  ChevronRight,
  FileText,
} from 'lucide-react';
import { STEM_HUBS } from '../../constants/branding';
import { RegisterStudentModal } from '../../components/admin/RegisterStudentModal';
import { RegisterMentorModal } from '../../components/admin/RegisterMentorModal';
import { PublishNewsModal } from '../../components/admin/PublishNewsModal';
import { ScheduleEventModal } from '../../components/admin/ScheduleEventModal';
import { Link } from 'react-router-dom';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { students, mentors, applicants, news, deleteStudent, deleteMentor, updateApplicantStatus } = useData();

  // Custom modal state hooks
  const studentModal = useModal(false);
  const mentorModal = useModal(false);
  const newsModal = useModal(false);
  const eventModal = useModal(false);

  // Quick Action Form Tab state
  const [activeTab, setActiveTab] = useState<'log' | 'student' | 'mentor'>('log');

  const pendingApplicantsCount = applicants.filter((a) => a.status === 'Under Review').length;

  return (
    <div className="space-y-8 py-2">
      {/* Admin Header Banner with Quick Command Buttons */}
      <div className="bg-slate-900 text-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C89B3C] bg-white/10 px-3 py-1 rounded border border-white/20 inline-block">
            National Directorate Operations Console
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">ET STEM Program Oversight</h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Welcome back, <span className="text-white font-bold">{user?.name || 'Director'}</span>. Manage scholar registrations, faculty mentors, press announcements, and national STEM operations.
          </p>
        </div>

        {/* Quick Command Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={studentModal.openModal}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-white bg-[#0B6B3A] hover:bg-[#08522C] px-3.5 py-2.5 rounded-lg shadow-xs transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Register Scholar</span>
          </button>

          <button
            onClick={mentorModal.openModal}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-900 bg-[#C89B3C] hover:bg-[#b08732] px-3.5 py-2.5 rounded-lg shadow-xs transition-colors"
          >
            <UserCheck className="w-4 h-4" />
            <span>+ Register Mentor</span>
          </button>

          <button
            onClick={newsModal.openModal}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-white px-3.5 py-2.5 rounded-lg border border-slate-700 transition-colors"
          >
            <Newspaper className="w-4 h-4 text-emerald-400" />
            <span>Publish News</span>
          </button>

          <button
            onClick={eventModal.openModal}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-white px-3.5 py-2.5 rounded-lg border border-slate-700 transition-colors"
          >
            <Calendar className="w-4 h-4 text-amber-400" />
            <span>Schedule Event</span>
          </button>
        </div>
      </div>

      {/* Dynamic Overview Metrics connected to state */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Registered Scholars"
          value={`${students.length} Scholars`}
          change={`${students.filter((s) => s.status === 'Active').length} Active`}
          icon={GraduationCap}
          description="Across 6 Regional Centers"
        />
        <StatCard
          label="Active Faculty Mentors"
          value={`${mentors.length} Mentors`}
          change="Faculty & Engineers"
          icon={Users}
          description="Aerospace & Software Division"
        />
        <StatCard
          label="Pending Admissions"
          value={`${pendingApplicantsCount} Applicants`}
          change={pendingApplicantsCount > 0 ? 'Review Needed' : 'Up to Date'}
          changeType={pendingApplicantsCount > 0 ? 'positive' : 'neutral'}
          icon={FileText}
          description="Cohort 4 Candidates"
        />
        <StatCard
          label="Published Articles"
          value={`${news.length} News`}
          change="Public Press Feed"
          icon={Newspaper}
          description="Media & Announcements"
        />
      </div>

      {/* Main Operations Section: Quick Action Workstation */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70">
          <div>
            <h3 className="text-base font-bold text-slate-900">Scholar & Mentor Operations Workstation</h3>
            <p className="text-xs text-slate-500">Quickly register new entries or manage recently onboarded platform users</p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('log')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'log'
                  ? 'bg-[#0B6B3A] text-white shadow-2xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Registrations Log ({students.length + mentors.length})
            </button>
            <button
              onClick={studentModal.openModal}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-[#0B6B3A] border border-emerald-200 hover:bg-emerald-100 transition-colors flex items-center space-x-1"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>+ Register Scholar</span>
            </button>
            <button
              onClick={mentorModal.openModal}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-[#C89B3C] border border-amber-200 hover:bg-amber-100 transition-colors flex items-center space-x-1"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>+ Register Mentor</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Recent Registrations Feed */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Registered Scholars List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-2">
                  <GraduationCap className="w-4 h-4 text-[#0B6B3A]" />
                  <span>Enrolled Scholars Directory ({students.length})</span>
                </h4>
                <Link to="/admin/students" className="text-[11px] font-bold text-[#0B6B3A] hover:underline flex items-center">
                  View All →
                </Link>
              </div>

              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {students.map((student) => (
                  <div
                    key={student.id}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200 hover:border-emerald-300 transition-all flex items-center justify-between text-xs group"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-900 group-hover:text-[#0B6B3A] transition-colors">
                          {student.name}
                        </span>
                        <span className="text-[10px] font-extrabold text-[#0B6B3A] bg-emerald-100 px-2 py-0.2 rounded">
                          {student.studentId}
                        </span>
                      </div>
                      <p className="text-slate-500 text-[11px]">
                        {student.program} • {student.hub}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] text-slate-400 font-semibold">{student.cohort}</span>
                      <button
                        onClick={() => deleteStudent(student.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                        title="Delete Scholar"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Registered Mentors List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-2">
                  <Users className="w-4 h-4 text-[#C89B3C]" />
                  <span>Faculty Mentors Directory ({mentors.length})</span>
                </h4>
                <Link to="/admin/mentors" className="text-[11px] font-bold text-[#0B6B3A] hover:underline flex items-center">
                  View All →
                </Link>
              </div>

              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {mentors.map((mentor) => (
                  <div
                    key={mentor.id}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200 hover:border-amber-300 transition-all flex items-center justify-between text-xs group"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-900 group-hover:text-[#C89B3C] transition-colors">
                          {mentor.name}
                        </span>
                        <span className="text-[10px] font-extrabold text-[#C89B3C] bg-amber-100 px-2 py-0.2 rounded">
                          {mentor.badge}
                        </span>
                      </div>
                      <p className="text-slate-500 text-[11px]">
                        {mentor.dept} • {mentor.hub}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] text-slate-500 font-semibold">{mentor.count}</span>
                      <button
                        onClick={() => deleteMentor(mentor.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                        title="Delete Mentor"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Admissions Review Quick Card */}
      {pendingApplicantsCount > 0 && (
        <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-200/60 pb-3">
            <div>
              <span className="text-[10px] font-bold text-[#C89B3C] uppercase tracking-wider bg-amber-100 px-2 py-0.5 rounded">
                Admissions Pipeline Action
              </span>
              <h3 className="text-base font-bold text-slate-900 mt-1">
                {pendingApplicantsCount} Applicant Candidates Require Review
              </h3>
            </div>
            <Link
              to="/admin/admissions"
              className="px-4 py-2 bg-[#0B6B3A] text-white text-xs font-bold rounded-lg hover:bg-[#08522C] transition-colors inline-flex items-center space-x-1 shrink-0"
            >
              <span>Go to Admissions Review Portal</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {applicants
              .filter((a) => a.status === 'Under Review')
              .slice(0, 3)
              .map((app) => (
                <div key={app.id} className="bg-white p-3.5 rounded-xl border border-amber-200 shadow-2xs space-y-2 text-xs">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>{app.name}</span>
                    <span className="text-[10px] text-amber-700 font-bold bg-amber-100 px-1.5 py-0.5 rounded">
                      Math: {app.mathScore}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {app.school} ({app.region})
                  </p>
                  <div className="pt-2 flex items-center justify-end space-x-2 border-t border-slate-100">
                    <button
                      onClick={() => updateApplicantStatus(app.id, 'Accepted')}
                      className="px-2.5 py-1 bg-[#0B6B3A] text-white text-[11px] font-bold rounded hover:bg-[#08522C]"
                    >
                      Accept Candidate
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Regional Hub Capacity Section */}
      <div className="bg-[#FFFFFF] rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
          Regional STEM Hub Operations & Infrastructure Capacity
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {STEM_HUBS.map((hub) => (
            <div key={hub.name} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{hub.name}</span>
                <span className="text-[10px] font-bold text-[#0B6B3A] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                  {hub.students} Scholars
                </span>
              </div>
              <p className="text-slate-500 text-[11px]">{hub.location}</p>
              <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                <div className="bg-[#0B6B3A] h-1.5 rounded-full" style={{ width: `${(hub.students / 1200) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Registration Modals */}
      <RegisterStudentModal isOpen={studentModal.isOpen} onClose={studentModal.closeModal} />
      <RegisterMentorModal isOpen={mentorModal.isOpen} onClose={mentorModal.closeModal} />
      <PublishNewsModal isOpen={newsModal.isOpen} onClose={newsModal.closeModal} />
      <ScheduleEventModal isOpen={eventModal.isOpen} onClose={eventModal.closeModal} />
    </div>
  );
};

