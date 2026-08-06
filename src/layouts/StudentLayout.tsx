import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Sidebar } from '../components/common/Sidebar';
import { PortalHeader } from '../components/common/PortalHeader';
import { useAuth } from '../hooks';

export const StudentLayout: React.FC = () => {
  const { user, role } = useAuth();

  if (!user || role !== 'student') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar portalType="student" />
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          <PortalHeader />
          <main className="p-6 md:p-8 flex-1 max-w-7xl w-full mx-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
