import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { AuthProvider } from '@/contexts/AuthContext'
import { ThemeProvider } from '@/contexts/ThemeContext'

// Auth Pages
import LoginPage from '@/pages/auth/LoginPage'
import SplashScreen from '@/pages/auth/SplashScreen'

// Student Pages
import StudentDashboard from '@/pages/student/Dashboard'
import AttendanceHistory from '@/pages/student/AttendanceHistory'
import Leaderboard from '@/pages/student/Leaderboard'
import Notices from '@/pages/student/Notices'
import Profile from '@/pages/student/Profile'

// Teacher Pages
import TeacherDashboard from '@/pages/teacher/Dashboard'
import MarkAttendance from '@/pages/teacher/MarkAttendance'
import SearchStudent from '@/pages/teacher/SearchStudent'
import ManageNotices from '@/pages/teacher/ManageNotices'

// Layout Components
import StudentLayout from '@/components/layout/StudentLayout'
import TeacherLayout from '@/components/layout/TeacherLayout'
import ProtectedRoute from '@/components/auth/ProtectedRoute'

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="sid-ui-theme">
      <AuthProvider>
        <div className="min-h-screen bg-background font-sans antialiased">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<SplashScreen />} />
            <Route path="/login" element={<LoginPage />} />
            
            {/* Student Routes */}
            <Route path="/student" element={
              <ProtectedRoute allowedRoles={['student']}>
                <StudentLayout />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="/student/dashboard" replace />} />
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="history" element={<AttendanceHistory />} />
              <Route path="leaderboard" element={<Leaderboard />} />
              <Route path="notices" element={<Notices />} />
              <Route path="profile" element={<Profile />} />
            </Route>
            
            {/* Teacher Routes */}
            <Route path="/teacher" element={
              <ProtectedRoute allowedRoles={['teacher']}>
                <TeacherLayout />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="/teacher/dashboard" replace />} />
              <Route path="dashboard" element={<TeacherDashboard />} />
              <Route path="mark-attendance" element={<MarkAttendance />} />
              <Route path="search" element={<SearchStudent />} />
              <Route path="notices" element={<ManageNotices />} />
            </Route>
            
            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toaster />
        </div>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App


