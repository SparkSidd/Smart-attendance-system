import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function AttendanceHistory() {
  const attendanceData = [
    { date: '2024-01-15', subject: 'Data Structures', time: '09:00 AM', status: 'present', points: 50 },
    { date: '2024-01-15', subject: 'Computer Networks', time: '11:00 AM', status: 'present', points: 50 },
    { date: '2024-01-14', subject: 'Database Systems', time: '02:00 PM', status: 'present', points: 50 },
    { date: '2024-01-14', subject: 'Software Engineering', time: '04:00 PM', status: 'absent', points: 0 },
    { date: '2024-01-13', subject: 'Data Structures', time: '09:00 AM', status: 'present', points: 50 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Attendance History</h1>
        <p className="text-gray-600">Track your attendance record and performance</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Recent Attendance</h3>
        </div>
        
        <div className="divide-y divide-gray-200">
          {attendanceData.map((record, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-full ${
                    record.status === 'present' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {record.status === 'present' ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600" />
                    )}
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900">{record.subject}</h4>
                    <div className="flex items-center text-sm text-gray-500 mt-1">
                      <Calendar className="h-4 w-4 mr-1" />
                      {record.date}
                      <Clock className="h-4 w-4 ml-3 mr-1" />
                      {record.time}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                    record.status === 'present' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {record.status === 'present' ? 'Present' : 'Absent'}
                  </span>
                  {record.points > 0 && (
                    <p className="text-sm text-green-600 mt-1">+{record.points} points</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
