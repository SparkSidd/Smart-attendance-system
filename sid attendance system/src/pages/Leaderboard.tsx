import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Medal, Award, Trophy, Zap } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockLeaderboard } from '@/data/mockData';
import AnimatedCounter from '@/components/ui/animated-counter';

const Leaderboard: React.FC = () => {
  const [hoveredRank, setHoveredRank] = useState<number | null>(null);

  const getPodiumHeight = (rank: number) => {
    switch (rank) {
      case 1: return 'h-24';
      case 2: return 'h-20';
      case 3: return 'h-16';
      default: return 'h-12';
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2: return <Medal className="w-6 h-6 text-gray-400" />;
      case 3: return <Award className="w-6 h-6 text-amber-600" />;
      default: return null;
    }
  };

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1: return 'from-yellow-400 to-yellow-500';
      case 2: return 'from-gray-300 to-gray-400';
      case 3: return 'from-amber-400 to-amber-500';
      default: return 'from-blue-400 to-blue-500';
    }
  };

  const topThree = mockLeaderboard.slice(0, 3);
  const rest = mockLeaderboard.slice(3);

  return (
    <Layout>
      <div className="p-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Class Leaderboard</h1>
          <p className="text-gray-600">See how you rank among your peers</p>
        </motion.div>

        {/* Podium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center text-gray-800 flex items-center justify-center gap-2">
                <Trophy className="w-8 h-8 text-yellow-500" />
                Top Performers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-center gap-4 py-8">
                {/* 2nd Place */}
                <motion.div 
                  className="flex flex-col items-center"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  onHoverStart={() => setHoveredRank(2)}
                  onHoverEnd={() => setHoveredRank(null)}
                >
                  <div className="relative mb-3">
                    <img 
                      src={topThree[1]?.avatar} 
                      alt={topThree[1]?.name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-gray-300"
                    />
                    <div className="absolute -top-2 -right-2 bg-white rounded-full p-1">
                      <Medal className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <div className={`w-20 ${getPodiumHeight(2)} bg-gradient-to-t ${getRankBg(2)} rounded-t-xl flex flex-col items-center justify-end pb-2`}>
                    <span className="text-white font-bold text-lg">2</span>
                  </div>
                  <p className="font-semibold text-center mt-2">{topThree[1]?.name}</p>
                  <Badge className="mt-1">{topThree[1]?.points} pts</Badge>
                  {hoveredRank === 2 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute top-0 text-4xl"
                    >
                      🎉
                    </motion.div>
                  )}
                </motion.div>

                {/* 1st Place */}
                <motion.div 
                  className="flex flex-col items-center relative"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                  onHoverStart={() => setHoveredRank(1)}
                  onHoverEnd={() => setHoveredRank(null)}
                >
                  <div className="relative mb-3">
                    <img 
                      src={topThree[0]?.avatar} 
                      alt={topThree[0]?.name}
                      className="w-20 h-20 rounded-full object-cover border-4 border-yellow-400"
                    />
                    <div className="absolute -top-2 -right-2 bg-white rounded-full p-1">
                      <Crown className="w-6 h-6 text-yellow-500" />
                    </div>
                  </div>
                  <div className={`w-24 ${getPodiumHeight(1)} bg-gradient-to-t ${getRankBg(1)} rounded-t-xl flex flex-col items-center justify-end pb-2`}>
                    <span className="text-white font-bold text-xl">1</span>
                  </div>
                  <p className="font-bold text-center mt-2">{topThree[0]?.name}</p>
                  <Badge className="mt-1 bg-yellow-100 text-yellow-800 border-yellow-300">
                    {topThree[0]?.points} pts
                  </Badge>
                  {hoveredRank === 1 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute top-0 text-4xl"
                    >
                      🏆
                    </motion.div>
                  )}
                </motion.div>

                {/* 3rd Place */}
                <motion.div 
                  className="flex flex-col items-center"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  onHoverStart={() => setHoveredRank(3)}
                  onHoverEnd={() => setHoveredRank(null)}
                >
                  <div className="relative mb-3">
                    <img 
                      src={topThree[2]?.avatar} 
                      alt={topThree[2]?.name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-amber-500"
                    />
                    <div className="absolute -top-2 -right-2 bg-white rounded-full p-1">
                      <Award className="w-5 h-5 text-amber-600" />
                    </div>
                  </div>
                  <div className={`w-20 ${getPodiumHeight(3)} bg-gradient-to-t ${getRankBg(3)} rounded-t-xl flex flex-col items-center justify-end pb-2`}>
                    <span className="text-white font-bold text-lg">3</span>
                  </div>
                  <p className="font-semibold text-center mt-2">{topThree[2]?.name}</p>
                  <Badge className="mt-1">{topThree[2]?.points} pts</Badge>
                  {hoveredRank === 3 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute top-0 text-4xl"
                    >
                      🥉
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Full Rankings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-800">Complete Rankings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockLeaderboard.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-200 ${
                    entry.name === 'Alex Johnson' 
                      ? 'bg-blue-50 border-2 border-blue-200 shadow-md' 
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white bg-gradient-to-r ${
                      entry.rank <= 3 ? getRankBg(entry.rank) : 'from-gray-400 to-gray-500'
                    }`}>
                      {entry.rank}
                    </div>
                    <img 
                      src={entry.avatar} 
                      alt={entry.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-gray-800">{entry.name}</h4>
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          <AnimatedCounter value={entry.points} duration={1000 + index * 100} />
                        </Badge>
                        <span className="text-sm font-medium text-gray-600">
                          <AnimatedCounter value={entry.percentage} suffix="%" duration={800 + index * 100} />
                        </span>
                      </div>
                    </div>
                  </div>

                  {entry.rank <= 3 && (
                    <div className="ml-2">
                      {getRankIcon(entry.rank)}
                    </div>
                  )}
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Leaderboard;