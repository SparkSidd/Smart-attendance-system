import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Star, 
  Target, 
  Flame, 
  Calendar,
  Users,
  TrendingUp,
  Award,
  Medal,
  Crown,
  Zap,
  BookOpen,
  Clock,
  CheckCircle
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';

const Achievements: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const playerStats = {
    totalPoints: 2840,
    level: 12,
    streak: 15,
    rank: 23,
    totalStudents: 156,
    completedAchievements: 18,
    totalAchievements: 32
  };

  const achievements = [
    {
      id: 1,
      title: 'Perfect Attendance',
      description: 'Attend all classes for a full week',
      icon: Trophy,
      category: 'attendance',
      points: 100,
      rarity: 'gold',
      completed: true,
      completedDate: '2024-03-15',
      progress: 100
    },
    {
      id: 2,
      title: 'Early Bird',
      description: 'Arrive early to class 10 times',
      icon: Star,
      category: 'punctuality',
      points: 50,
      rarity: 'silver',
      completed: true,
      completedDate: '2024-03-10',
      progress: 100
    },
    {
      id: 3,
      title: 'Consistency Champion',
      description: 'Maintain 95% attendance for a month',
      icon: Target,
      category: 'attendance',
      points: 200,
      rarity: 'gold',
      completed: true,
      completedDate: '2024-03-20',
      progress: 100
    },
    {
      id: 4,
      title: 'Streak Master',
      description: 'Maintain 15-day attendance streak',
      icon: Flame,
      category: 'streak',
      points: 150,
      rarity: 'gold',
      completed: true,
      completedDate: '2024-03-22',
      progress: 100
    },
    {
      id: 5,
      title: 'Weekend Warrior',
      description: 'Attend all weekend classes for a month',
      icon: Calendar,
      category: 'attendance',
      points: 120,
      rarity: 'silver',
      completed: false,
      progress: 75
    },
    {
      id: 6,
      title: 'Class Representative',
      description: 'Achieve highest attendance in class',
      icon: Crown,
      category: 'leadership',
      points: 300,
      rarity: 'platinum',
      completed: false,
      progress: 85
    },
    {
      id: 7,
      title: 'Study Group Leader',
      description: 'Organize 5 study groups',
      icon: Users,
      category: 'social',
      points: 100,
      rarity: 'bronze',
      completed: false,
      progress: 60
    },
    {
      id: 8,
      title: 'Rapid Learner',
      description: 'Complete assignments before deadline 10 times',
      icon: Zap,
      category: 'academic',
      points: 80,
      rarity: 'silver',
      completed: false,
      progress: 40
    },
    {
      id: 9,
      title: 'Bookworm',
      description: 'Visit library 20 times in a month',
      icon: BookOpen,
      category: 'academic',
      points: 75,
      rarity: 'bronze',
      completed: false,
      progress: 20
    },
    {
      id: 10,
      title: 'Time Master',
      description: 'Never be late for 30 consecutive classes',
      icon: Clock,
      category: 'punctuality',
      points: 180,
      rarity: 'gold',
      completed: false,
      progress: 30
    }
  ];

  const categories = [
    { id: 'all', label: 'All', icon: Award },
    { id: 'attendance', label: 'Attendance', icon: CheckCircle },
    { id: 'punctuality', label: 'Punctuality', icon: Clock },
    { id: 'streak', label: 'Streaks', icon: Flame },
    { id: 'academic', label: 'Academic', icon: BookOpen },
    { id: 'social', label: 'Social', icon: Users },
    { id: 'leadership', label: 'Leadership', icon: Crown }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'platinum':
        return 'bg-gradient-to-r from-gray-300 to-gray-400 text-gray-800';
      case 'gold':
        return 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900';
      case 'silver':
        return 'bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700';
      case 'bronze':
        return 'bg-gradient-to-r from-orange-300 to-orange-400 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'attendance':
        return 'bg-green-100 text-green-700';
      case 'punctuality':
        return 'bg-blue-100 text-blue-700';
      case 'streak':
        return 'bg-red-100 text-red-700';
      case 'academic':
        return 'bg-purple-100 text-purple-700';
      case 'social':
        return 'bg-pink-100 text-pink-700';
      case 'leadership':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredAchievements = selectedCategory === 'all' 
    ? achievements 
    : achievements.filter(achievement => achievement.category === selectedCategory);

  const experienceToNextLevel = (playerStats.level + 1) * 100;
  const currentExperience = playerStats.totalPoints % 100;

  return (
    <Layout>
      <div className="min-h-screen gradient-mesh-alt p-6 relative overflow-hidden">
        {/* Floating aesthetic elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating-effect"></div>
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating-effect" style={{animationDelay: '3s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating-effect" style={{animationDelay: '6s'}}></div>
        </div>

        <div className="max-w-6xl mx-auto space-y-6 relative z-10">
          {/* Enhanced Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div 
              className="flex justify-center mb-4"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 rounded-3xl flex items-center justify-center modern-shadow-lg glow-effect">
                <Trophy className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-600 bg-clip-text text-transparent mb-2">
              Achievements & Rewards
            </h1>
            <p className="text-gray-600 text-lg">Track your progress and unlock amazing rewards!</p>
          </motion.div>

          {/* Enhanced Player Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="morphism-card modern-shadow-lg border-0 bg-gradient-to-r from-indigo-500/10 to-purple-600/10 backdrop-blur-lg">
              <CardContent className="p-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Medal className="w-8 h-8 text-yellow-300" />
                    </div>
                    <div className="text-2xl font-bold">{playerStats.level}</div>
                    <div className="text-indigo-100 text-sm">Level</div>
                    <div className="mt-2">
                      <Progress value={(currentExperience / 100) * 100} className="h-2 bg-indigo-400" />
                      <div className="text-xs text-indigo-200 mt-1">
                        {currentExperience}/100 XP to Level {playerStats.level + 1}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Flame className="w-8 h-8 text-orange-300" />
                    </div>
                    <div className="text-2xl font-bold">{playerStats.streak}</div>
                    <div className="text-indigo-100 text-sm">Day Streak</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <TrendingUp className="w-8 h-8 text-green-300" />
                    </div>
                    <div className="text-2xl font-bold">#{playerStats.rank}</div>
                    <div className="text-indigo-100 text-sm">Class Rank</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Star className="w-8 h-8 text-yellow-300" />
                    </div>
                    <div className="text-2xl font-bold">{playerStats.totalPoints}</div>
                    <div className="text-indigo-100 text-sm">Total Points</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category, index) => (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex items-center gap-2 ${
                        selectedCategory === category.id 
                          ? 'bg-purple-600 hover:bg-purple-700' 
                          : 'hover:bg-purple-50'
                      }`}
                    >
                      <category.icon className="w-4 h-4" />
                      {category.label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <Card className={`shadow-lg border-0 transition-all duration-300 hover:shadow-xl ${
                  achievement.completed 
                    ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200' 
                    : 'bg-white hover:bg-gray-50'
                }`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        achievement.completed 
                          ? 'bg-green-100' 
                          : 'bg-gray-100'
                      }`}>
                        <achievement.icon className={`w-6 h-6 ${
                          achievement.completed 
                            ? 'text-green-600' 
                            : 'text-gray-500'
                        }`} />
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge className={`text-xs font-bold ${getRarityColor(achievement.rarity)}`}>
                          {achievement.rarity.toUpperCase()}
                        </Badge>
                        {achievement.completed && (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className={`font-bold text-lg ${
                        achievement.completed ? 'text-green-800' : 'text-gray-900'
                      }`}>
                        {achievement.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {achievement.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Badge className={`text-xs ${getCategoryColor(achievement.category)}`}>
                        {achievement.category}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="font-semibold text-gray-900">{achievement.points}</span>
                      </div>
                    </div>
                    
                    {!achievement.completed && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-semibold">{achievement.progress}%</span>
                        </div>
                        <Progress value={achievement.progress} className="h-2" />
                      </div>
                    )}
                    
                    {achievement.completed && achievement.completedDate && (
                      <div className="text-xs text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                        Completed on {new Date(achievement.completedDate).toLocaleDateString()}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Progress Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Card className="shadow-lg border-0 bg-gradient-to-r from-gray-50 to-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                  Achievement Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Overall Progress</span>
                    <span className="font-semibold">
                      {playerStats.completedAchievements} / {playerStats.totalAchievements}
                    </span>
                  </div>
                  <Progress 
                    value={(playerStats.completedAchievements / playerStats.totalAchievements) * 100} 
                    className="h-3"
                  />
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-600">4</div>
                      <div className="text-sm text-gray-600">Gold</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-500">2</div>
                      <div className="text-sm text-gray-600">Silver</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-500">0</div>
                      <div className="text-sm text-gray-600">Bronze</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">0</div>
                      <div className="text-sm text-gray-600">Platinum</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Achievements;
