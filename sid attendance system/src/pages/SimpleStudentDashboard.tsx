import React from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Users, 
  Trophy, 
  Bell, 
  TrendingUp, 
  Star, 
  Award, 
  Clock,
  BookOpen,
  MapPin,
  Zap,
  Target,
  Flame,
  GraduationCap 
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const SimpleStudentDashboard: React.FC = () => {
  const attendanceData = {
    overall: 87,
    thisWeek: 80,
    totalClasses: 200,
    attendedClasses: 174,
    points: 1420,
    rank: 3,
    streak: 15,
    level: 12
  };

  const subjects = [
    { name: 'Data Structures', percentage: 93, color: 'bg-blue-500', classes: '42/45', credits: 4 },
    { name: 'Algorithms', percentage: 88, color: 'bg-green-500', classes: '35/40', credits: 4 },
    { name: 'Database Systems', percentage: 79, color: 'bg-orange-500', classes: '30/38', credits: 3 },
    { name: 'Software Engineering', percentage: 90, color: 'bg-purple-500', classes: '38/42', credits: 4 },
  ];

  const todaySchedule = [
    { 
      subject: 'Data Structures', 
      time: '09:00 - 10:30', 
      room: 'Lab-101', 
      instructor: 'Dr. Smith',
      type: 'Lab',
      status: 'upcoming'
    },
    { 
      subject: 'Algorithms', 
      time: '11:00 - 12:30', 
      room: 'CR-205', 
      instructor: 'Prof. Johnson',
      type: 'Theory',
      status: 'current'
    },
    { 
      subject: 'Database Systems', 
      time: '14:00 - 15:30', 
      room: 'Lab-102', 
      instructor: 'Dr. Williams',
      type: 'Lab',
      status: 'completed'
    }
  ];

  const notices = [
    { title: 'Mid-term Exam Schedule Released', time: '2 hours ago', priority: 'high', category: 'Exam' },
    { title: 'Assignment Submission Due Tomorrow', time: '5 hours ago', priority: 'medium', category: 'Assignment' },
    { title: 'Tech Fest Registration Open', time: '1 day ago', priority: 'low', category: 'Event' },
    { title: 'Library Extended Hours This Week', time: '2 days ago', priority: 'low', category: 'Facility' },
  ];

  const achievements = [
    { title: 'Perfect Week', description: '100% attendance this week', icon: Trophy, unlocked: true, points: 100 },
    { title: 'Early Bird', description: 'Never late for 30 days', icon: Clock, unlocked: true, points: 75 },
    { title: 'Streak Master', description: '15-day attendance streak', icon: Flame, unlocked: true, points: 150 },
    { title: 'Top Performer', description: '90%+ for 3 months', icon: Target, unlocked: false, points: 200 },
  ];

  return (
    <Layout>
      <div className="min-h-screen gradient-mesh p-6 relative overflow-hidden">
        {/* Floating aesthetic elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating-effect"></div>
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating-effect" style={{animationDelay: '3s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto space-y-6 relative z-10">
          {/* Enhanced Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-20 h-20 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-3xl flex items-center justify-center modern-shadow-lg glow-effect"
              >
                <GraduationCap className="w-10 h-10 text-white" />
              </motion.div>
              <div className="text-left">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Tech University
                </h1>
                <p className="text-xl font-semibold text-gray-700">Computer Science & Engineering</p>
              </div>
            </div>
            
            <div className="morphism-card modern-shadow-lg rounded-3xl p-8 max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                Welcome to SIGIL Dashboard
              </h2>
              <p className="text-gray-600 mb-4">Smart Integrated Gamified Intelligent Learning System</p>
              
              {/* Quick Stats Banner */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-center mb-1">
                    <Flame className="w-5 h-5 text-orange-500" />
                  </div>
                  <div className="text-lg font-bold text-gray-900">{attendanceData.streak}</div>
                  <div className="text-xs text-gray-600">Day Streak</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center justify-center mb-1">
                    <Award className="w-5 h-5 text-purple-500" />
                  </div>
                  <div className="text-lg font-bold text-gray-900">Level {attendanceData.level}</div>
                  <div className="text-xs text-gray-600">Current Level</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center justify-center mb-1">
                    <Target className="w-5 h-5 text-green-500" />
                  </div>
                  <div className="text-lg font-bold text-gray-900">{attendanceData.overall}%</div>
                  <div className="text-xs text-gray-600">Attendance</div>
                </div>
                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center justify-center mb-1">
                    <Star className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div className="text-lg font-bold text-gray-900">{attendanceData.points}</div>
                  <div className="text-xs text-gray-600">XP Points</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100">Overall Attendance</p>
                      <p className="text-3xl font-bold">{attendanceData.overall}%</p>
                      <p className="text-sm text-blue-200">{attendanceData.attendedClasses}/{attendanceData.totalClasses} classes</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-blue-200" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100">This Week</p>
                      <p className="text-3xl font-bold">{attendanceData.thisWeek}%</p>
                      <p className="text-sm text-green-200">12/15 classes</p>
                    </div>
                    <Calendar className="w-8 h-8 text-green-200" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100">Points Earned</p>
                      <p className="text-3xl font-bold">{attendanceData.points}</p>
                      <p className="text-sm text-orange-200">This semester</p>
                    </div>
                    <Star className="w-8 h-8 text-orange-200" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100">Class Rank</p>
                      <p className="text-3xl font-bold">#{attendanceData.rank}</p>
                      <p className="text-sm text-purple-200">Out of 45 students</p>
                    </div>
                    <Trophy className="w-8 h-8 text-purple-200" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Today's Schedule */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-green-600" />
                  Today's Schedule
                  <Badge className="ml-2 bg-green-100 text-green-700">
                    {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {todaySchedule.map((classItem, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                        classItem.status === 'current' 
                          ? 'border-green-300 bg-green-50' 
                          : classItem.status === 'completed'
                          ? 'border-gray-300 bg-gray-50'
                          : 'border-blue-300 bg-blue-50'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-gray-900">{classItem.subject}</h3>
                          <Badge className={`text-xs ${
                            classItem.status === 'current' 
                              ? 'bg-green-100 text-green-700' 
                              : classItem.status === 'completed'
                              ? 'bg-gray-100 text-gray-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {classItem.status}
                          </Badge>
                        </div>
                        
                        <div className="space-y-1 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{classItem.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>{classItem.room}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <GraduationCap className="w-4 h-4" />
                            <span>{classItem.instructor}</span>
                          </div>
                        </div>
                        
                        <div className="pt-2">
                          <Badge className={`text-xs ${
                            classItem.type === 'Lab' 
                              ? 'bg-purple-100 text-purple-700' 
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {classItem.type}
                          </Badge>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Subject Progress */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="lg:col-span-2"
            >
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Subject-wise Attendance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {subjects.map((subject, index) => (
                    <motion.div 
                      key={index} 
                      className="space-y-3 morphism-card p-4 rounded-2xl modern-shadow"
                      whileHover={{ scale: 1.02, y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <motion.div 
                            className={`w-5 h-5 rounded-full ${subject.color} glow-effect`}
                            whileHover={{ scale: 1.2 }}
                          ></motion.div>
                          <span className="font-semibold text-gray-800">{subject.name}</span>
                          <Badge className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-xs font-medium">
                            {subject.credits} Credits
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-600 font-medium">{subject.classes}</span>
                          <Badge 
                            variant={subject.percentage >= 90 ? "default" : subject.percentage >= 80 ? "secondary" : "destructive"}
                            className="font-bold"
                          >
                            {subject.percentage}%
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={subject.percentage} className="flex-1 h-3 rounded-full" />
                        <BookOpen className="w-5 h-5 text-purple-500" />
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            <div className="space-y-6">
              {/* Notices */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <Card className="shadow-lg border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5 text-orange-600" />
                      Latest Notices
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {notices.map((notice, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          notice.priority === 'high' ? 'bg-red-500' : 
                          notice.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`} />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium text-sm">{notice.title}</p>
                            <Badge className={`text-xs ${
                              notice.category === 'Exam' ? 'bg-red-100 text-red-700' :
                              notice.category === 'Assignment' ? 'bg-blue-100 text-blue-700' :
                              notice.category === 'Event' ? 'bg-purple-100 text-purple-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {notice.category}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {notice.time}
                          </p>
                        </div>
                        <div className={`px-2 py-1 rounded text-xs font-medium ${
                          notice.priority === 'high' ? 'bg-red-100 text-red-700' : 
                          notice.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {notice.priority}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Achievements */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <Card className="shadow-lg border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-purple-600" />
                      Achievements
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {achievements.map((achievement, index) => (
                      <div key={index} className={`flex items-start gap-3 p-3 rounded-lg ${
                        achievement.unlocked ? 'bg-green-50 border border-green-200' : 'bg-gray-50 opacity-60'
                      }`}>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          achievement.unlocked ? 'bg-green-100' : 'bg-gray-200'
                        }`}>
                          <achievement.icon className={`w-5 h-5 ${
                            achievement.unlocked ? 'text-green-600' : 'text-gray-500'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{achievement.title}</p>
                          <p className="text-xs text-gray-600">{achievement.description}</p>
                          {achievement.unlocked && (
                            <div className="flex items-center gap-1 mt-1">
                              <Zap className="w-3 h-3 text-orange-500" />
                              <span className="text-xs font-semibold text-orange-600">+{achievement.points} XP</span>
                            </div>
                          )}
                        </div>
                        {achievement.unlocked && (
                          <Badge variant="default" className="bg-green-100 text-green-700">
                            Unlocked
                          </Badge>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SimpleStudentDashboard;
