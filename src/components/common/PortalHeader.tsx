import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Bell, Search, Globe, ChevronRight, User as UserIcon } from 'lucide-react';
import { useAuth } from '../../hooks';

export const PortalHeader: React.FC = () => {
  const location = useLocation();
  const { user, role } = useAuth();

  // Format breadcrumbs from pathname
  const pathParts = location.pathname.split('/').filter(Boolean);
  const currentTitle = pathParts[pathParts.length - 1]
    ? pathParts[pathParts.length - 1].charAt(0).toUpperCase() + pathParts[pathParts.length - 1].slice(1)
    : 'Dashboard';

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 text-xs text-slate-500">
        <Link to="/" className="hover:text-[#0B6B3A] flex items-center space-x-1 font-medium">
          <Globe className="w-3.5 h-3.5" />
          <span>ET STEM</span>
        </Link>
        {pathParts.map((part, index) => {
          const to = `/${pathParts.slice(0, index + 1).join('/')}`;
          const isLast = index === pathParts.length - 1;
          const label = part.charAt(0).toUpperCase() + part.slice(1);
          return (
            <React.Fragment key={to}>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              {isLast ? (
                <span className="font-semibold text-slate-800 capitalize">{label}</span>
              ) : (
                <Link to={to} className="hover:text-[#0B6B3A] capitalize">
                  {label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-4">
        {/* Quick Search */}
        <div className="relative hidden md:block">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search courses, students, resources..."
            className="pl-8 pr-4 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-hidden focus:ring-1 focus:ring-[#0B6B3A] focus:bg-white w-64 transition-all"
          />
        </div>

        {/* Notifications */}
        <Link
          to={`/${role}/messages`}
          className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
          title="Notifications & Messages"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#C62828] rounded-full animate-pulse" />
        </Link>

        {/* Active User Badge & Role (Navigates to Profile) */}
        <Link
          to={role === 'student' ? '/student/profile' : role === 'mentor' ? '/mentor/settings' : '/admin/settings'}
          className="flex items-center space-x-2 border-l border-slate-200 pl-4 hover:opacity-80 transition-opacity cursor-pointer group"
          title="View My Profile"
        >
          <div className="text-right hidden sm:block">
            <p className="text-xs font-semibold text-slate-800 leading-tight group-hover:text-[#0B6B3A] transition-colors">{user?.name || 'Authorized User'}</p>
            <p className="text-[10px] text-slate-500 font-medium capitalize">
              {role} Account • {user?.studentId || user?.badgeNumber || 'Verified'}
            </p>
          </div>
          <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#0B6B3A] border border-emerald-200 flex items-center justify-center font-bold text-xs shadow-2xs group-hover:bg-[#0B6B3A] group-hover:text-white transition-colors">
            {user?.name.charAt(0) || <UserIcon className="w-4 h-4" />}
          </div>
        </Link>
      </div>
    </header>
  );
};
