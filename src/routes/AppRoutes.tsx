import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import { PublicLayout } from '../layouts/PublicLayout';
import { StudentLayout } from '../layouts/StudentLayout';
import { MentorLayout } from '../layouts/MentorLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { AuthLayout } from '../layouts/AuthLayout';

// Public Pages
import { HomePage } from '../pages/public/HomePage';
import { AboutPage } from '../pages/public/AboutPage';
import { ProgramsPage } from '../pages/public/ProgramsPage';
import { AdmissionsPage } from '../pages/public/AdmissionsPage';
import { GalleryPage } from '../pages/public/GalleryPage';
import { NewsPage } from '../pages/public/NewsPage';
import { FaqsPage } from '../pages/public/FaqsPage';
import { LoginPage } from '../pages/public/LoginPage';
import { NotFoundPage } from '../pages/public/NotFoundPage';

// Student Portal Pages
import { StudentDashboard } from '../pages/student/StudentDashboard';
import { StudentProfile } from '../pages/student/StudentProfile';
import { StudentCourses } from '../pages/student/StudentCourses';
import { StudentResources } from '../pages/student/StudentResources';
import { StudentAssignments } from '../pages/student/StudentAssignments';
import { StudentGrades } from '../pages/student/StudentGrades';
import { StudentEvents } from '../pages/student/StudentEvents';
import { StudentCertificates } from '../pages/student/StudentCertificates';
import { StudentMessages } from '../pages/student/StudentMessages';
import { StudentSettings } from '../pages/student/StudentSettings';

// Mentor Portal Pages
import { MentorDashboard } from '../pages/mentor/MentorDashboard';
import { MentorStudents } from '../pages/mentor/MentorStudents';
import { MentorCourses } from '../pages/mentor/MentorCourses';
import { MentorAttendance } from '../pages/mentor/MentorAttendance';
import { MentorResources } from '../pages/mentor/MentorResources';
import { MentorGrades } from '../pages/mentor/MentorGrades';
import { MentorMessages } from '../pages/mentor/MentorMessages';
import { MentorSettings } from '../pages/mentor/MentorSettings';

// Admin Dashboard Pages
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { AdminUsers } from '../pages/admin/AdminUsers';
import { AdminStudents } from '../pages/admin/AdminStudents';
import { AdminMentors } from '../pages/admin/AdminMentors';
import { AdminPrograms } from '../pages/admin/AdminPrograms';
import { AdminAdmissions } from '../pages/admin/AdminAdmissions';
import { AdminNews } from '../pages/admin/AdminNews';
import { AdminGallery } from '../pages/admin/AdminGallery';
import { AdminEvents } from '../pages/admin/AdminEvents';
import { AdminTestimonials } from '../pages/admin/AdminTestimonials';
import { AdminPartners } from '../pages/admin/AdminPartners';
import { AdminReports } from '../pages/admin/AdminReports';
import { AdminSettings } from '../pages/admin/AdminSettings';

export const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Layout Route */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/faqs" element={<FaqsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Student Portal Routes */}
        <Route element={<StudentLayout />}>
          <Route path="/student" element={<Navigate to="/student/dashboard" replace />} />
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/profile" element={<StudentProfile />} />
          <Route path="/student/courses" element={<StudentCourses />} />
          <Route path="/student/resources" element={<StudentResources />} />
          <Route path="/student/assignments" element={<StudentAssignments />} />
          <Route path="/student/grades" element={<Navigate to="/student/dashboard" replace />} />
          <Route path="/student/events" element={<StudentEvents />} />
          <Route path="/student/certificates" element={<StudentCertificates />} />
          <Route path="/student/messages" element={<StudentMessages />} />
          <Route path="/student/settings" element={<StudentSettings />} />
        </Route>

        {/* Mentor Portal Routes */}
        <Route element={<MentorLayout />}>
          <Route path="/mentor" element={<Navigate to="/mentor/dashboard" replace />} />
          <Route path="/mentor/dashboard" element={<MentorDashboard />} />
          <Route path="/mentor/students" element={<MentorStudents />} />
          <Route path="/mentor/courses" element={<MentorCourses />} />
          <Route path="/mentor/attendance" element={<MentorAttendance />} />
          <Route path="/mentor/resources" element={<MentorResources />} />
          <Route path="/mentor/grades" element={<Navigate to="/mentor/dashboard" replace />} />
          <Route path="/mentor/messages" element={<MentorMessages />} />
          <Route path="/mentor/settings" element={<MentorSettings />} />
        </Route>

        {/* Admin Dashboard Routes */}
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/students" element={<AdminStudents />} />
          <Route path="/admin/mentors" element={<AdminMentors />} />
          <Route path="/admin/programs" element={<AdminPrograms />} />
          <Route path="/admin/admissions" element={<AdminAdmissions />} />
          <Route path="/admin/news" element={<AdminNews />} />
          <Route path="/admin/gallery" element={<AdminGallery />} />
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/testimonials" element={<AdminTestimonials />} />
          <Route path="/admin/partners" element={<AdminPartners />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
