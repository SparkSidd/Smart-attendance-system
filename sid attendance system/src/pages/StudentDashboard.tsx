import React from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import AttendanceOverview from '@/components/dashboard/AttendanceOverview';
import SubjectProgress from '@/components/dashboard/SubjectProgress';
import WeeklyTrend from '@/components/dashboard/WeeklyTrend';
import Gamification from '@/components/dashboard/Gamification';
import LeaderboardPreview from '@/components/dashboard/LeaderboardPreview';
import NoticesCarousel from '@/components/dashboard/NoticesCarousel';
import { mockSubjects } from '@/data/mockData';

const StudentDashboard: React.FC = () => {
  const overallPercentage = 87;
  const totalClasses = 200;
  const attendedClasses = 174;

  console.log('StudentDashboard - Rendering...'); // Debug log

  return (
    <Layout>
      <div className="p-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Dashboard</h1>
          <p className="text-gray-600">Track your attendance, achievements, and progress</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <AttendanceOverview
              overallPercentage={overallPercentage}
              totalClasses={totalClasses}
              attendedClasses={attendedClasses}
              trend="up"
            />
            
            <SubjectProgress subjects={mockSubjects} />
            
            <WeeklyTrend />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <Gamification />
            <LeaderboardPreview />
            <NoticesCarousel />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default StudentDashboard;