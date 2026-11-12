import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  History, 
  Trophy, 
  Bell, 
  User, 
  Settings,
  LogOut,
  GraduationCap,
  Users,
  ClipboardCheck,
  BarChart3,
  Calendar,
  FileText,
  BookOpen,
  Award,
  HelpCircle
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';

// Student Navigation Items
const studentNavigationItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: History, label: 'Attendance History', path: '/history' },
  { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
  { icon: Award, label: 'Achievements', path: '/achievements' },
  { icon: Bell, label: 'Notices', path: '/notices' },
  { icon: User, label: 'Profile', path: '/profile' },
  { icon: Settings, label: 'Settings', path: '/settings' },
  { icon: HelpCircle, label: 'Help & FAQ', path: '/faq' },
];

// Teacher Navigation Items
const teacherNavigationItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: ClipboardCheck, label: 'Mark Attendance', path: '/attendance' },
  { icon: Users, label: 'Manage Students', path: '/manage-students' },
  { icon: BarChart3, label: 'Analytics & Reports', path: '/analytics' },
  { icon: Calendar, label: 'Class Schedule', path: '/schedule' },
  { icon: FileText, label: 'Notices & Announcements', path: '/notices' },
  { icon: BookOpen, label: 'Subjects & Classes', path: '/subjects' },
  { icon: User, label: 'Profile', path: '/profile' },
  { icon: Settings, label: 'Settings', path: '/settings' },
  { icon: HelpCircle, label: 'Help & FAQ', path: '/faq' },
];

const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Get navigation items based on user role
  const navigationItems = user?.role === 'teacher' ? teacherNavigationItems : studentNavigationItems;

  return (
    <motion.div 
      className="h-screen w-64 glass-sidebar text-white modern-shadow-lg relative overflow-hidden"
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-600/20 via-purple-600/20 to-pink-600/20 animate-pulse"></div>
      
      <div className="p-6 relative z-10">
        <motion.div 
          className="flex items-center gap-3 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-12 h-12 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-xl flex items-center justify-center modern-shadow glow-effect"
          >
            <GraduationCap className="w-6 h-6" />
          </motion.div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">SIGIL</h1>
            <p className="text-sm text-gray-300">Smart Attendance</p>
          </div>
        </motion.div>

        {user && (
          <motion.div 
            className="mb-8 p-4 glass-card rounded-xl border border-white/20 modern-shadow"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-3">
              <motion.img 
                whileHover={{ scale: 1.1 }}
                src={user.avatar || 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'} 
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover modern-shadow"
              />
              <div>
                <p className="font-semibold text-sm text-white">{user.name}</p>
                <p className="text-xs text-gray-300">{user.registrationNumber || 'Teacher'}</p>
              </div>
            </div>
          </motion.div>
        )}

        <nav className="space-y-2">
          {navigationItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <motion.button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'hover:bg-gray-700/50 text-gray-300 hover:text-white'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ x: isActive ? 0 : 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>

      <div className="absolute bottom-6 left-6 right-6">
        <motion.button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-300 hover:text-red-200 transition-all duration-200"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Sidebar;