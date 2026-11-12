import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ProgressRing from '@/components/ui/progress-ring';
import AnimatedCounter from '@/components/ui/animated-counter';

interface AttendanceOverviewProps {
  overallPercentage: number;
  totalClasses: number;
  attendedClasses: number;
  trend: 'up' | 'down' | 'stable';
}

const AttendanceOverview: React.FC<AttendanceOverviewProps> = ({
  overallPercentage,
  totalClasses,
  attendedClasses,
  trend
}) => {
  const getInsight = () => {
    if (overallPercentage >= 90) return "Excellent attendance! Keep it up! 🎉";
    if (overallPercentage >= 80) return "Good attendance. Aim for 90% for excellence!";
    if (overallPercentage >= 75) return "You're meeting requirements. Can you do better?";
    return "Attendance below required threshold. Please improve!";
  };

  const getInsightIcon = () => {
    if (overallPercentage >= 75) return <TrendingUp className="w-5 h-5 text-green-500" />;
    return <AlertCircle className="w-5 h-5 text-red-500" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-800">Overall Attendance</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4">
              <ProgressRing percentage={overallPercentage} size={100}>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">
                    <AnimatedCounter value={overallPercentage} suffix="%" />
                  </div>
                  <div className="text-xs text-gray-500">Overall</div>
                </div>
              </ProgressRing>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">
                    Attended: <AnimatedCounter value={attendedClasses} className="font-semibold" />
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  <span className="text-sm text-gray-600">
                    Total: <AnimatedCounter value={totalClasses} className="font-semibold" />
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {trend === 'up' ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : trend === 'down' ? (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  ) : (
                    <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                  )}
                  <span className={`text-sm font-medium ${
                    trend === 'up' ? 'text-green-600' : 
                    trend === 'down' ? 'text-red-600' : 'text-yellow-600'
                  }`}>
                    {trend === 'up' ? 'Improving' : trend === 'down' ? 'Declining' : 'Stable'}
                  </span>
                </div>
              </div>
            </div>

            <motion.div 
              className="p-3 bg-gray-50 rounded-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-start gap-2">
                {getInsightIcon()}
                <p className="text-sm text-gray-700">{getInsight()}</p>
              </div>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AttendanceOverview;