import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AttendanceReports from './pages/attendance-reports';
import ParentNotifications from './pages/parent-notifications';
import MarkAttendance from './pages/mark-attendance';
import StudentManagement from './pages/student-management';
import TeacherLogin from './pages/teacher-login';
import TeacherDashboard from './pages/teacher-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AttendanceReports />} />
        <Route path="/attendance-reports" element={<AttendanceReports />} />
        <Route path="/parent-notifications" element={<ParentNotifications />} />
        <Route path="/mark-attendance" element={<MarkAttendance />} />
        <Route path="/student-management" element={<StudentManagement />} />
        <Route path="/teacher-login" element={<TeacherLogin />} />
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
