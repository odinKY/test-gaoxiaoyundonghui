import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Unauthorized from './pages/Unauthorized';
import AdminDashboard from './pages/admin/Dashboard';
import UserManagement from './pages/admin/UserManagement';
import SportsMeetManagement from './pages/admin/SportsMeetManagement';
import SportItemManagement from './pages/admin/SportItemManagement';
import EnrollmentManagement from './pages/admin/EnrollmentManagement';
import ScoreManagement from './pages/admin/ScoreManagement';
import AnnouncementManagement from './pages/admin/AnnouncementManagement';
import RefereeManagement from './pages/admin/RefereeManagement';
import DepartmentManagement from './pages/admin/DepartmentManagement';
import TeamManagement from './pages/admin/TeamManagement';
import RefereeDashboard from './pages/referee/Dashboard';
import RefereeScoreEntry from './pages/referee/ScoreEntry';
import StudentDashboard from './pages/student/Dashboard';
import StudentScoreQuery from './pages/student/ScoreQuery';
import StudentEnrollment from './pages/student/Enrollment';
import StudentAnnouncement from './pages/student/Announcement';
import StudentProfile from './pages/student/Profile';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* 公共路由 */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* 管理员路由 */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <UserManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/sports-meets"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <SportsMeetManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/sport-items"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <SportItemManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/enrollments"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <EnrollmentManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/scores"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <ScoreManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/referees"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <RefereeManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/announcements"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <AnnouncementManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/departments"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <DepartmentManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/teams"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN', 'ROLE_REFEREE']}>
                <TeamManagement />
              </ProtectedRoute>
            }
          />

          {/* 裁判员路由 */}
          <Route
            path="/referee/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ROLE_REFEREE']}>
                <RefereeDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/referee/scores"
            element={
              <ProtectedRoute allowedRoles={['ROLE_REFEREE']}>
                <RefereeScoreEntry />
              </ProtectedRoute>
            }
          />

          {/* 学生路由 */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute allowedRoles={['ROLE_STUDENT']}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/scores"
          element={
            <ProtectedRoute allowedRoles={['ROLE_STUDENT']}>
              <StudentScoreQuery />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/enrollments"
          element={
            <ProtectedRoute allowedRoles={['ROLE_STUDENT']}>
              <StudentEnrollment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/announcements"
          element={
            <ProtectedRoute allowedRoles={['ROLE_STUDENT']}>
              <StudentAnnouncement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/profile"
          element={
            <ProtectedRoute allowedRoles={['ROLE_STUDENT']}>
              <StudentProfile />
            </ProtectedRoute>
          }
        />

          {/* 默认跳转到登录页 */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
