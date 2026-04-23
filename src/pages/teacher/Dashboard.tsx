import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../../contexts/AuthContext';
import { Users, Calendar, CheckCircle, Clock, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { 
      label: 'Total Students', 
      value: '156', 
      icon: Users, 
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    { 
      label: 'Classes Today', 
      value: '4', 
      icon: Calendar, 
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    { 
      label: 'Present Today', 
      value: '142', 
      icon: CheckCircle, 
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    { 
      label: 'Avg Attendance', 
      value: '87%', 
      icon: TrendingUp, 
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
  ];

  const todaysClasses = [
    { subject: 'Data Structures', time: '09:00 AM', students: 45, present: 42, room: 'CS-201' },
    { subject: 'Algorithms', time: '11:00 AM', students: 38, present: 35, room: 'CS-202' },
    { subject: 'Database Systems', time: '02:00 PM', students: 52, present: 48, room: 'CS-203' },
    { subject: 'Software Engineering', time: '04:00 PM', students: 41, present: 0, room: 'CS-204' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name?.split(' ')[1]}!</h1>
        <p className="text-gray-600">Here's your teaching dashboard for today</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-full ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Today's Classes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Today's Classes</h3>
          <Calendar className="h-5 w-5 text-gray-400" />
        </div>
        
        <div className="space-y-4">
          {todaysClasses.map((class_, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-4 h-4 rounded-full ${
                  class_.present > 0 ? 'bg-green-500' : 
                  new Date().getHours() < parseInt(class_.time) ? 'bg-yellow-500' : 'bg-red-500'
                }`} />
                <div>
                  <h4 className="font-medium text-gray-900">{class_.subject}</h4>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    {class_.time} • Room {class_.room}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <p className="font-medium text-gray-900">
                  {class_.present}/{class_.students}
                </p>
                <p className="text-sm text-gray-500">
                  {class_.present > 0 ? Math.round((class_.present / class_.students) * 100) : 0}% present
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
          <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Mark Attendance</h3>
          <p className="text-gray-600 text-sm mb-4">Quick attendance marking for your classes</p>
          <button
            onClick={() => navigate('/teacher/mark-attendance')}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Start Session
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
          <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Student Search</h3>
          <p className="text-gray-600 text-sm mb-4">Find and view student attendance records</p>
          <button
            onClick={() => navigate('/teacher/search')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Search Students
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
          <Clock className="h-12 w-12 text-purple-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Reports</h3>
          <p className="text-gray-600 text-sm mb-4">Generate attendance reports and analytics</p>
          <button
            onClick={() => toast.info('Detailed reports will be available in the next backend phase.')}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            View Reports
          </button>
        </div>
      </motion.div>
    </div>
  );
}
