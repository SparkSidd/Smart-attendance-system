import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Calendar, 
  Clock, 
  Trophy, 
  Target, 
  Zap, 
  TrendingUp,
  Wifi,
  CheckCircle,
  Sun,
  Star,
  Award,
  BookOpen,
  Users,
  Bell,
  ChevronRight,
  Brain,
  Flame,
  Gift,
  Timer,
  Calendar as CalendarIcon,
  BarChart3,
  Crown,
  Sparkles
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';

interface MissedClassRecord {
  date: string;
  reason: string;
}

interface SubjectClassDetails {
  subject: string;
  attendance: number;
  color: string;
  nextClass: string;
  faculty: string;
  room: string;
  nextTest: string;
  missedClasses: MissedClassRecord[];
}

export default function Dashboard() {
  const { user } = useAuth();
  const [isScanning, setIsScanning] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');
  const [selectedClass, setSelectedClass] = useState<SubjectClassDetails | null>(null);
  const navigate = useNavigate();

  const handleNFCScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
    }, 2000);
  };

  // Chart data
  const weeklyData = [
    { day: 'Mon', attendance: 85, classes: 4 },
    { day: 'Tue', attendance: 92, classes: 5 },
    { day: 'Wed', attendance: 78, classes: 4 },
    { day: 'Thu', attendance: 88, classes: 3 },
    { day: 'Fri', attendance: 95, classes: 4 },
    { day: 'Sat', attendance: 80, classes: 2 },
  ];

  const subjectProgress: SubjectClassDetails[] = [
    {
      subject: 'Data Structures',
      attendance: 94,
      color: '#007AFF',
      nextClass: 'Friday, 9:00 AM',
      faculty: 'Dr. Neha Kapoor',
      room: 'CS-201',
      nextTest: 'Quiz 3 - May 02, 2026',
      missedClasses: [
        { date: 'Apr 11, 2026', reason: 'Medical leave' },
      ],
    },
    {
      subject: 'Algorithms',
      attendance: 88,
      color: '#34C759',
      nextClass: 'Thursday, 11:00 AM',
      faculty: 'Prof. Amit Verma',
      room: 'CS-204',
      nextTest: 'Mid Module Test - May 04, 2026',
      missedClasses: [
        { date: 'Mar 26, 2026', reason: 'Late arrival marked absent' },
        { date: 'Apr 09, 2026', reason: 'Event duty' },
      ],
    },
    {
      subject: 'Database Systems',
      attendance: 92,
      color: '#FF9500',
      nextClass: 'Friday, 2:00 PM',
      faculty: 'Dr. R. Iyer',
      room: 'CS-105 Lab',
      nextTest: 'Practical Assessment - May 06, 2026',
      missedClasses: [
        { date: 'Apr 03, 2026', reason: 'Network outage in lab batch' },
      ],
    },
    {
      subject: 'Networks',
      attendance: 85,
      color: '#AF52DE',
      nextClass: 'Monday, 10:00 AM',
      faculty: 'Ms. Kavya Nair',
      room: 'ECE-302',
      nextTest: 'Surprise Test Window - Next Week',
      missedClasses: [
        { date: 'Mar 22, 2026', reason: 'Outstation travel' },
        { date: 'Apr 07, 2026', reason: 'Missed NFC check-in' },
        { date: 'Apr 15, 2026', reason: 'Attendance not submitted on time' },
      ],
    },
    {
      subject: 'Software Eng',
      attendance: 96,
      color: '#FF3B30',
      nextClass: 'Tuesday, 4:00 PM',
      faculty: 'Dr. Pooja Singh',
      room: 'CS-310',
      nextTest: 'Case Study Viva - May 10, 2026',
      missedClasses: [],
    },
  ];

  const attendanceRingData = [
    { name: 'Present', value: 94, fill: '#34C759' },
    { name: 'Absent', value: 6, fill: '#FF3B30' },
  ];

  const leaderboardPreview = [
    { rank: 1, name: 'Priya Sharma', points: 3250, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya' },
    { rank: 2, name: 'Alex Smith', points: 2450, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex', isCurrentUser: true },
    { rank: 3, name: 'Raj Patel', points: 2380, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=raj' },
  ];

  const badges = [
    { id: 1, name: 'Perfect Week', icon: '🎯', earned: true, color: 'from-blue-500 to-blue-600' },
    { id: 2, name: 'Early Bird', icon: '🌅', earned: true, color: 'from-orange-500 to-yellow-500' },
    { id: 3, name: 'Streak Master', icon: '🔥', earned: false, color: 'from-red-500 to-pink-500' },
    { id: 4, name: 'Top Student', icon: '👑', earned: true, color: 'from-purple-500 to-indigo-500' },
  ];

  const notices = [
    { id: 1, title: 'Mid-term Schedule Released', time: '2 hours ago', type: 'important' },
    { id: 2, title: 'Library Extended Hours', time: '1 day ago', type: 'info' },
    { id: 3, title: 'Holiday - Republic Day', time: '3 days ago', type: 'holiday' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20">
      <div className="flex">
        {/* Left Sidebar */}
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className="w-80 bg-gradient-to-b from-slate-900 to-slate-800 min-h-screen p-6 shadow-2xl"
        >
          {/* Logo Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-3 mb-12"
          >
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl">
              <Crown className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">SID Attendance System</h1>
              <p className="text-slate-400 text-sm">Smart Attendance</p>
            </div>
          </motion.div>

          {/* User Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl p-6 mb-8 border border-blue-500/20"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="relative">
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="w-16 h-16 rounded-2xl border-4 border-white/20"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-slate-800"></div>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">{user?.name}</h3>
                <p className="text-slate-300 text-sm">{user?.rollNumber}</p>
                <p className="text-blue-400 text-xs font-medium">Level {user?.level}</p>
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-2xl font-black text-white">{user?.points?.toLocaleString()}</p>
                <p className="text-slate-400 text-xs">Points</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-black text-green-400">{user?.streak}</p>
                <p className="text-slate-400 text-xs">Day Streak</p>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <motion.button
              onClick={handleNFCScan}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 px-6 rounded-2xl flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transition-all"
            >
              <Wifi className="h-6 w-6" />
              <span>Quick Scan NFC</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              className="w-full bg-slate-700/50 text-white font-semibold py-3 px-6 rounded-2xl flex items-center justify-between hover:bg-slate-700/70 transition-all"
            >
              <div className="flex items-center space-x-3">
                <BarChart3 className="h-5 w-5 text-blue-400" />
                <span>View Analytics</span>
              </div>
              <ChevronRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              className="w-full bg-slate-700/50 text-white font-semibold py-3 px-6 rounded-2xl flex items-center justify-between hover:bg-slate-700/70 transition-all"
            >
              <div className="flex items-center space-x-3">
                <Trophy className="h-5 w-5 text-yellow-400" />
                <span>Leaderboard</span>
              </div>
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>

          {/* Achievement Badges */}
          <div className="mt-8">
            <h4 className="text-white font-bold mb-4 flex items-center">
              <Sparkles className="h-4 w-4 mr-2 text-yellow-400" />
              Recent Badges
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {badges.slice(0, 4).map((badge, index) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className={`p-4 rounded-xl bg-gradient-to-br ${badge.color} ${
                    badge.earned ? 'opacity-100' : 'opacity-40'
                  } text-center`}
                >
                  <div className="text-2xl mb-1">{badge.icon}</div>
                  <p className="text-white text-xs font-semibold">{badge.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Main Content Area */}
        <div className="flex-1 p-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-black text-slate-900 mb-2">
                  Good morning, {user?.name?.split(' ')[0]}! 
                  <motion.span
                    animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3 }}
                    className="inline-block ml-2"
                  >
                    👋
                  </motion.span>
                </h1>
                <p className="text-slate-600 text-lg font-medium">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/80 backdrop-blur-xl rounded-2xl px-6 py-3 shadow-lg border border-white/20 flex items-center space-x-2"
                >
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-slate-700 font-medium">All systems online</span>
                </motion.div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => navigate('/student/notices')}
                  className="relative p-3 bg-white/80 backdrop-blur-xl rounded-xl shadow-lg border border-white/20"
                >
                  <Bell className="h-5 w-5 text-slate-600" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-12 gap-6">
            {/* Attendance Ring Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="col-span-12 lg:col-span-4"
            >
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/20 h-full">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Overall Attendance</h3>
                    <p className="text-slate-600">This semester</p>
                  </div>
                  <Target className="h-6 w-6 text-blue-500" />
                </div>
                
                <div className="relative h-48 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={attendanceRingData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        startAngle={90}
                        endAngle={450}
                        dataKey="value"
                      >
                        {attendanceRingData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-4xl font-black text-slate-900">94%</p>
                      <p className="text-slate-600 text-sm">Attendance</p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="text-center p-3 bg-green-50 rounded-xl">
                    <p className="text-2xl font-bold text-green-600">142</p>
                    <p className="text-green-700 text-sm">Present</p>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-xl">
                    <p className="text-2xl font-bold text-red-600">9</p>
                    <p className="text-red-700 text-sm">Absent</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Weekly Attendance Graph */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="col-span-12 lg:col-span-8"
            >
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/20">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Weekly Progress</h3>
                    <p className="text-slate-600">Attendance trends</p>
                  </div>
                  <div className="flex space-x-2">
                    {['week', 'month'].map((period) => (
                      <button
                        key={period}
                        onClick={() => setSelectedTimeframe(period)}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                          selectedTimeframe === period
                            ? 'bg-blue-500 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {period.charAt(0).toUpperCase() + period.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="day" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#64748b' }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#64748b' }}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'white',
                          border: 'none',
                          borderRadius: '12px',
                          boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="attendance" 
                        stroke="#007AFF" 
                        strokeWidth={3}
                        dot={{ fill: '#007AFF', strokeWidth: 2, r: 6 }}
                        activeDot={{ r: 8, fill: '#007AFF' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>

            {/* Subject Progress Bars */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="col-span-12 lg:col-span-6"
            >
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/20">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Subject Progress</h3>
                    <p className="text-slate-600">Individual subject attendance</p>
                  </div>
                  <BookOpen className="h-6 w-6 text-purple-500" />
                </div>
                
                <div className="space-y-6">
                  {subjectProgress.map((subject, index) => (
                    <motion.button
                      key={subject.subject}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      onClick={() => setSelectedClass(subject)}
                      className="w-full space-y-2 text-left p-3 rounded-2xl hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-semibold text-slate-900">{subject.subject}</span>
                          <p className="text-xs text-slate-500">{subject.missedClasses.length} missed classes</p>
                        </div>
                        <span className="font-bold text-slate-700">{subject.attendance}%</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: subject.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${subject.attendance}%` }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Smart Prediction Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="col-span-12 lg:col-span-6"
            >
              <div className="bg-gradient-to-br from-purple-500 to-blue-600 rounded-3xl p-8 shadow-xl text-white">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold">Smart Prediction</h3>
                    <p className="text-purple-100">AI-powered insights</p>
                  </div>
                  <Brain className="h-6 w-6 text-purple-200" />
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
                    <div className="flex items-center space-x-3 mb-2">
                      <Target className="h-5 w-5 text-green-300" />
                      <span className="font-semibold">Goal Prediction</span>
                    </div>
                    <p className="text-sm text-purple-100">
                      Attend <span className="font-bold text-white">3 more classes</span> to reach <span className="font-bold text-green-300">78% attendance</span>
                    </p>
                  </div>
                  
                  <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
                    <div className="flex items-center space-x-3 mb-2">
                      <Flame className="h-5 w-5 text-orange-300" />
                      <span className="font-semibold">Streak Alert</span>
                    </div>
                    <p className="text-sm text-purple-100">
                      You're on a <span className="font-bold text-orange-300">15-day streak!</span> Don't break it now.
                    </p>
                  </div>
                  
                  <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
                    <div className="flex items-center space-x-3 mb-2">
                      <Gift className="h-5 w-5 text-yellow-300" />
                      <span className="font-semibold">Reward Unlock</span>
                    </div>
                    <p className="text-sm text-purple-100">
                      <span className="font-bold text-yellow-300">250 points</span> away from unlocking "Perfect Month" badge
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Leaderboard Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="col-span-12 lg:col-span-6"
            >
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/20">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Leaderboard</h3>
                    <p className="text-slate-600">Top performers this month</p>
                  </div>
                  <Trophy className="h-6 w-6 text-yellow-500" />
                </div>
                
                <div className="space-y-4">
                  {leaderboardPreview.map((student, index) => (
                    <motion.div
                      key={student.rank}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className={`flex items-center space-x-4 p-4 rounded-2xl transition-all ${
                        student.isCurrentUser 
                          ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200' 
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                        index === 0 ? 'bg-yellow-500 text-white' :
                        index === 1 ? 'bg-slate-400 text-white' :
                        'bg-orange-500 text-white'
                      }`}>
                        {student.rank}
                      </div>
                      
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="w-10 h-10 rounded-xl"
                      />
                      
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900">
                          {student.name}
                          {student.isCurrentUser && (
                            <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">You</span>
                          )}
                        </p>
                        <p className="text-sm text-slate-600">{student.points.toLocaleString()} points</p>
                      </div>
                      
                      {index === 0 && <Crown className="h-5 w-5 text-yellow-500" />}
                    </motion.div>
                  ))}
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => navigate('/student/leaderboard')}
                  className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 rounded-2xl hover:shadow-lg transition-all"
                >
                  View Full Leaderboard
                </motion.button>
              </div>
            </motion.div>

            {/* Notice/Announcement Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="col-span-12 lg:col-span-6"
            >
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/20">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Latest Notices</h3>
                    <p className="text-slate-600">Stay updated</p>
                  </div>
                  <Bell className="h-6 w-6 text-orange-500" />
                </div>
                
                <div className="space-y-4">
                  {notices.map((notice, index) => (
                    <motion.div
                      key={notice.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      className="p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-all cursor-pointer"
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-3 h-3 rounded-full mt-2 ${
                          notice.type === 'important' ? 'bg-red-500' :
                          notice.type === 'holiday' ? 'bg-green-500' : 'bg-blue-500'
                        }`} />
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900 mb-1">{notice.title}</p>
                          <p className="text-sm text-slate-600">{notice.time}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-slate-400" />
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => navigate('/student/notices')}
                  className="w-full mt-4 bg-slate-100 text-slate-700 font-semibold py-3 rounded-2xl hover:bg-slate-200 transition-all"
                >
                  View All Notices
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedClass && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedClass(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
            >
              <div className="p-6 border-b border-slate-200 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{selectedClass.subject}</h3>
                  <p className="text-slate-600">Attendance: {selectedClass.attendance}%</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedClass(null)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 text-sm font-medium"
                >
                  Close
                </button>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50">
                  <p className="text-sm text-slate-500">Next Class</p>
                  <p className="text-lg font-semibold text-slate-900 mt-1">{selectedClass.nextClass}</p>
                  <p className="text-sm text-slate-600 mt-1">{selectedClass.faculty} • {selectedClass.room}</p>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50">
                  <p className="text-sm text-slate-500">Upcoming Test</p>
                  <p className="text-lg font-semibold text-slate-900 mt-1">{selectedClass.nextTest}</p>
                  <p className="text-sm text-slate-600 mt-1">Prepare key topics this week</p>
                </div>

                <div className="md:col-span-2 rounded-2xl border border-slate-200 p-4">
                  <p className="text-sm text-slate-500 mb-3">Missed Classes</p>
                  {selectedClass.missedClasses.length === 0 ? (
                    <p className="text-green-700 bg-green-50 border border-green-100 rounded-xl p-3 text-sm">
                      Great consistency. No missed classes recorded for this subject.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {selectedClass.missedClasses.map((missed) => (
                        <div key={`${selectedClass.subject}-${missed.date}`} className="flex items-center justify-between rounded-xl bg-red-50 border border-red-100 px-3 py-2">
                          <p className="text-sm font-medium text-slate-900">{missed.date}</p>
                          <p className="text-sm text-red-700">{missed.reason}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

