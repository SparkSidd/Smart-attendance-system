import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star, TrendingUp } from 'lucide-react';

export default function Leaderboard() {
  const leaderboardData = [
    { rank: 1, name: 'Priya Sharma', points: 3250, streak: 25, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya', level: 15 },
    { rank: 2, name: 'Alex Smith', points: 2450, streak: 15, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex', level: 12, isCurrentUser: true },
    { rank: 3, name: 'Raj Patel', points: 2380, streak: 18, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=raj', level: 12 },
    { rank: 4, name: 'Sarah Johnson', points: 2200, streak: 12, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah', level: 11 },
    { rank: 5, name: 'Mike Chen', points: 2150, streak: 10, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike', level: 11 },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Medal className="h-6 w-6 text-amber-600" />;
      default:
        return <Star className="h-6 w-6 text-gray-300" />;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-500';
      case 3:
        return 'bg-gradient-to-r from-amber-400 to-amber-600';
      default:
        return 'bg-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Leaderboard</h1>
        <p className="text-gray-600">See how you rank among your classmates</p>
      </div>

      {/* Top 3 Podium */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">Top Performers</h3>
        
        <div className="flex justify-center items-end space-x-4 mb-8">
          {/* 2nd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center"
          >
            <img
              src={leaderboardData[1].avatar}
              alt={leaderboardData[1].name}
              className="w-16 h-16 rounded-full mx-auto mb-2 border-4 border-gray-300"
            />
            <div className="bg-gray-300 text-white px-3 py-1 rounded-full text-sm font-bold mb-2">2</div>
            <p className="font-medium text-sm">{leaderboardData[1].name}</p>
            <p className="text-xs text-gray-500">{leaderboardData[1].points} pts</p>
          </motion.div>

          {/* 1st Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0 }}
            className="text-center relative"
          >
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
              <Trophy className="h-8 w-8 text-yellow-500" />
            </div>
            <img
              src={leaderboardData[0].avatar}
              alt={leaderboardData[0].name}
              className="w-20 h-20 rounded-full mx-auto mb-2 border-4 border-yellow-400"
            />
            <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold mb-2">1</div>
            <p className="font-medium">{leaderboardData[0].name}</p>
            <p className="text-sm text-gray-500">{leaderboardData[0].points} pts</p>
          </motion.div>

          {/* 3rd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <img
              src={leaderboardData[2].avatar}
              alt={leaderboardData[2].name}
              className="w-16 h-16 rounded-full mx-auto mb-2 border-4 border-amber-400"
            />
            <div className="bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-bold mb-2">3</div>
            <p className="font-medium text-sm">{leaderboardData[2].name}</p>
            <p className="text-xs text-gray-500">{leaderboardData[2].points} pts</p>
          </motion.div>
        </div>
      </div>

      {/* Full Leaderboard */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Full Rankings</h3>
        </div>
        
        <div className="divide-y divide-gray-200">
          {leaderboardData.map((student, index) => (
            <motion.div
              key={student.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-6 hover:bg-gray-50 transition-colors ${
                student.isCurrentUser ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8">
                    {getRankIcon(student.rank)}
                  </div>
                  
                  <img
                    src={student.avatar}
                    alt={student.name}
                    className="w-12 h-12 rounded-full"
                  />
                  
                  <div>
                    <h4 className={`font-medium ${student.isCurrentUser ? 'text-blue-900' : 'text-gray-900'}`}>
                      {student.name}
                      {student.isCurrentUser && (
                        <span className="ml-2 text-sm text-blue-600 font-normal">(You)</span>
                      )}
                    </h4>
                    <div className="flex items-center text-sm text-gray-500">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      Level {student.level}
                      <span className="ml-3">🔥 {student.streak} day streak</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">{student.points.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">points</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
