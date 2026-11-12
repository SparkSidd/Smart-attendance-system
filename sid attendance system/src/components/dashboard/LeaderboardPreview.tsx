import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Medal, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockLeaderboard } from '@/data/mockData';
import { useNavigate } from 'react-router-dom';

const LeaderboardPreview: React.FC = () => {
  const navigate = useNavigate();
  const topThree = mockLeaderboard.slice(0, 3);
  const currentUser = mockLeaderboard.find(entry => entry.name === 'Alex Johnson');

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-4 h-4 text-yellow-500" />;
      case 2: return <Medal className="w-4 h-4 text-gray-400" />;
      case 3: return <Award className="w-4 h-4 text-amber-600" />;
      default: return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
    >
      <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
            onClick={() => navigate('/leaderboard')}>
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            Class Leaderboard
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Top 3 */}
          <div className="space-y-3">
            {topThree.map((entry, index) => (
              <motion.div
                key={entry.id}
                className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                  entry.name === 'Alex Johnson' 
                    ? 'bg-blue-50 border-2 border-blue-200' 
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="relative">
                  <img 
                    src={entry.avatar} 
                    alt={entry.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="absolute -top-1 -right-1 bg-white rounded-full p-1">
                    {getRankIcon(entry.rank)}
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-gray-800">{entry.name}</p>
                    <Badge variant="outline">{entry.points} pts</Badge>
                  </div>
                  <p className="text-sm text-gray-600">{entry.percentage}% attendance</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Current User Position */}
          {currentUser && currentUser.rank > 3 && (
            <motion.div 
              className="p-3 bg-blue-50 border-2 border-blue-200 rounded-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-blue-800">Your Rank</span>
                <Badge className="bg-blue-600 hover:bg-blue-700">#{currentUser.rank}</Badge>
              </div>
              <p className="text-xs text-blue-600 mt-1">
                {currentUser.rank - 3} positions behind top 3
              </p>
            </motion.div>
          )}

          <motion.button
            onClick={() => navigate('/leaderboard')}
            className="w-full p-2 text-blue-600 hover:text-blue-700 text-sm font-medium hover:bg-blue-50 rounded-lg transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            View Full Leaderboard →
          </motion.button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default LeaderboardPreview;