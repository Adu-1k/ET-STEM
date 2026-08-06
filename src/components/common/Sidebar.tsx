import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  BookOpen,
  FolderDown,
  FileCheck,
  Award,
  Calendar,
  MessageSquare,
  Settings,
  Users,
  GraduationCap,
  ClipboardList,
  CheckCircle2,
  FileText,
  Building2,
  Newspaper,
  Image as ImageIcon,
  Quote,
  TrendingUp,
  Plane,
  LogOut,
  Sliders,
} from 'lucide-react';
import { useAuth } from '../../hooks';

interface SidebarProps {
  portalType: 'student' | 'mentor' | 'admin';
}

export const Sidebar: React.FC<SidebarProps> = ({ portalType }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const studentLinks = [
    { name: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
    { name: 'My Profile', path: '/student/profile', icon: User },
    { name: 'Courses', path: '/student/courses', icon: BookOpen },
    { name: 'STEM Resources', path: '/student/resources', icon: FolderDown },
    { name: 'Projects', path: '/student/assignments', icon: FileCheck },
    { name: 'Events', path: '/student/events', icon: Calendar },
    { name: 'Certificates', path: '/student/certificates', icon: CheckCircle2 },
    { name: 'Messages', path: '/student/messages', icon: MessageSquare, badge: '2' },
    { name: 'Settings', path: '/student/settings', icon: Settings },
  ];

  const mentorLinks = [
    { name: 'Dashboard', path: '/mentor/dashboard', icon: LayoutDashboard },
    { name: 'Student Roster', path: '/mentor/students', icon: GraduationCap },
    { name: 'Courses Taught', path: '/mentor/courses', icon: BookOpen },
    { name: 'Attendance Track', path: '/mentor/attendance', icon: ClipboardList },
    { name: 'Upload Resources', path: '/mentor/resources', icon: FolderDown },
    { name: 'Messages & Q&A', path: '/mentor/messages', icon: MessageSquare, badge: '5' },
    { name: 'Account Settings', path: '/mentor/settings', icon: Settings },
  ];

  const adminLinks = [
    { name: 'Overview Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'All Platform Users', path: '/admin/users', icon: Users },
    { name: 'Students Directory', path: '/admin/students', icon: GraduationCap },
    { name: 'Mentors & Faculty', path: '/admin/mentors', icon: User },
    { name: 'STEM Programs', path: '/admin/programs', icon: BookOpen },
    { name: 'Admissions & Applicants', path: '/admin/admissions', icon: FileText, badge: '14' },
    { name: 'News & Press', path: '/admin/news', icon: Newspaper },
    { name: 'Hangar Gallery', path: '/admin/gallery', icon: ImageIcon },
    { name: 'STEM Events', path: '/admin/events', icon: Calendar },
    { name: 'Testimonials', path: '/admin/testimonials', icon: Quote },
    { name: 'Sponsors & Partners', path: '/admin/partners', icon: Building2 },
    { name: 'Reports & Analytics', path: '/admin/reports', icon: TrendingUp },
    { name: 'System Settings', path: '/admin/settings', icon: Sliders },
  ];

  let links = studentLinks;
  let portalTitle = 'Student Portal';
  let badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-200';

  if (portalType === 'mentor') {
    links = mentorLinks;
    portalTitle = 'Mentor Portal';
    badgeColor = 'bg-amber-100 text-amber-800 border-amber-200';
  } else if (portalType === 'admin') {
    links = adminLinks;
    portalTitle = 'Admin Dashboard';
    badgeColor = 'bg-[#0B6B3A] text-white border-transparent';
  }

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 min-h-screen">
      {/* Brand & Portal Badge Header */}
      <div className="p-4 border-b border-slate-800">
        <Link to="/" className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-md bg-[#0B6B3A] flex items-center justify-center text-white font-bold shrink-0">
            <Plane className="w-5 h-5 transform -rotate-45" />
          </div>
          <div className="overflow-hidden">
            <h1 className="text-white font-bold text-base tracking-tight truncate">ET STEM</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">EDUCATION PLATFORM</p>
          </div>
        </Link>
        <div className="mt-3 flex items-center justify-between">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${badgeColor}`}>
            {portalTitle}
          </span>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
          Navigation Menu
        </div>
        {links.map((item) => {
          const IconComponent = item.icon;
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                active
                  ? 'bg-[#0B6B3A] text-white shadow-xs font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <IconComponent className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                    active ? 'bg-white text-[#0B6B3A]' : 'bg-slate-800 text-[#C89B3C] border border-slate-700'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Info & Quick Exit */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/60">
        <div className="flex items-center space-x-3 px-2 py-1.5">
          <div className="w-8 h-8 rounded-full bg-[#0B6B3A] text-white flex items-center justify-center font-bold text-xs shrink-0">
            {user?.name.charAt(0) || 'U'}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-semibold text-white truncate">{user?.name || 'Authorized User'}</p>
            <p className="text-[10px] text-slate-400 truncate">{user?.email || 'user@stem.ethiopianairlines.com'}</p>
          </div>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            title="Sign Out"
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
