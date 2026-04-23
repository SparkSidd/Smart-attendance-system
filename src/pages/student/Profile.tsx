import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { User, Mail, Phone, MapPin, Calendar, Award } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();

  const achievements = [
    { title: 'Perfect Attendance', description: '30 days streak', icon: '🎯', color: 'bg-green-100 text-green-800' },
    { title: 'Top Student', description: 'Rank #2 this month', icon: '🏆', color: 'bg-yellow-100 text-yellow-800' },
    { title: 'Early Bird', description: 'Always on time', icon: '⏰', color: 'bg-blue-100 text-blue-800' },
    { title: 'Level Master', description: 'Reached Level 12', icon: '⭐', color: 'bg-purple-100 text-purple-800' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        <p className="text-gray-600">Manage your account and view your progress</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-1"
        >
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-100"
            />
            <h2 className="text-xl font-bold text-gray-900 mb-1">{user?.name}</h2>
            <p className="text-gray-600 mb-2">{user?.rollNumber}</p>
            <p className="text-sm text-gray-500 mb-4">{user?.class}</p>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-blue-600">{user?.level}</p>
                <p className="text-sm text-gray-500">Level</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{user?.points?.toLocaleString()}</p>
                <p className="text-sm text-gray-500">Points</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <User className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="font-medium text-gray-900">{user?.name}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium text-gray-900">{user?.email}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-medium text-gray-900">+91 98765 43210</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-medium text-gray-900">123 College Street, City</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Date of Birth</p>
                  <p className="font-medium text-gray-900">March 15, 2002</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
      >
        <div className="flex items-center mb-4">
          <Award className="h-6 w-6 text-yellow-500 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Achievements</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="text-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-2">{achievement.icon}</div>
              <h4 className="font-medium text-gray-900 mb-1">{achievement.title}</h4>
              <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
              <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${achievement.color}`}>
                Unlocked
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">94%</p>
            <p className="text-sm text-gray-500">Attendance Rate</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">{user?.streak}</p>
            <p className="text-sm text-gray-500">Day Streak</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600">15</p>
            <p className="text-sm text-gray-500">Subjects</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
