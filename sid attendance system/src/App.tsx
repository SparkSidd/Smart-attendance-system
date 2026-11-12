import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import LoginPage from '@/pages/LoginPage';
import SimpleStudentDashboard from '@/pages/SimpleStudentDashboard';
import TeacherDashboard from '@/pages/TeacherDashboard';
import AttendanceHistory from '@/pages/AttendanceHistory';
import Leaderboard from '@/pages/Leaderboard';
import Profile from '@/pages/Profile';
import Notices from '@/pages/Notices';
import Settings from '@/pages/Settings';
import ManageStudents from '@/pages/ManageStudents';
import Analytics from '@/pages/Analytics';
import ClassSchedule from '@/pages/ClassSchedule';
import Subjects from '@/pages/Subjects';
import Achievements from '@/pages/Achievements';
import FAQ from '@/pages/FAQ';

// Component to route to appropriate dashboard based on user role
const DashboardRouter: React.FC = () => {
  const { user } = useAuth();
  
  console.log('DashboardRouter - User:', user); // Debug log
  
  if (user?.role === 'teacher') {
    return <TeacherDashboard />;
  }
  
  return <SimpleStudentDashboard />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <DashboardRouter />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/history" 
            element={
              <ProtectedRoute role="student">
                <AttendanceHistory />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/leaderboard" 
            element={
              <ProtectedRoute role="student">
                <Leaderboard />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/achievements" 
            element={
              <ProtectedRoute role="student">
                <Achievements />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/notices" 
            element={
              <ProtectedRoute>
                <Notices />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/settings" 
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/faq" 
            element={
              <ProtectedRoute>
                <FAQ />
              </ProtectedRoute>
            } 
          />

          {/* Teacher-specific routes */}
          <Route 
            path="/attendance" 
            element={
              <ProtectedRoute role="teacher">
                <TeacherDashboard />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/manage-students" 
            element={
              <ProtectedRoute role="teacher">
                <ManageStudents />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/analytics" 
            element={
              <ProtectedRoute role="teacher">
                <Analytics />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/schedule" 
            element={
              <ProtectedRoute role="teacher">
                <ClassSchedule />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/subjects" 
            element={
              <ProtectedRoute role="teacher">
                <Subjects />
              </ProtectedRoute>
            } 
          />
          
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;