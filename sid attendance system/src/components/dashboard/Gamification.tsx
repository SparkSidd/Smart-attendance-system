import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Zap, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Achievement } from '@/types';
import { mockAchievements } from '@/data/mockData';
import AnimatedCounter from '@/components/ui/animated-counter';

const Gamification: React.FC = () => {
  const totalPoints = 2584;
  const currentLevel = Math.floor(totalPoints / 500) + 1;
  const pointsToNextLevel = (currentLevel * 500) - totalPoints;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
    >
      <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            Achievements & Points
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Points Summary */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">Total Points</span>
              </div>
              <p className="text-2xl font-bold text-blue-900">
                <AnimatedCounter value={totalPoints} />
              </p>
            </motion.div>

            <motion.div 
              className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-800">Level</span>
              </div>
              <p className="text-2xl font-bold text-green-900">
                <AnimatedCounter value={currentLevel} />
              </p>
            </motion.div>
          </div>

          {/* Level Progress */}
          <div className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-orange-800">Next Level Progress</span>
              <span className="text-xs text-orange-600">{pointsToNextLevel} points to go</span>
            </div>
            <div className="w-full bg-orange-200 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((500 - pointsToNextLevel) / 500) * 100}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Recent Achievements
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {mockAchievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                    achievement.unlocked 
                      ? 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-300 hover:shadow-md' 
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  }`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={achievement.unlocked ? { scale: 1.05, rotate: [0, -1, 1, 0] } : {}}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{achievement.icon}</span>
                    <span className={`text-xs font-medium ${
                      achievement.unlocked ? 'text-yellow-800' : 'text-gray-500'
                    }`}>
                      {achievement.title}
                    </span>
                  </div>
                  <p className={`text-xs ${
                    achievement.unlocked ? 'text-yellow-700' : 'text-gray-400'
                  }`}>
                    {achievement.description}
                  </p>
                  {achievement.unlocked && (
                    <Badge variant="secondary" className="mt-2 text-xs">
                      +{achievement.points} pts
                    </Badge>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Gamification;