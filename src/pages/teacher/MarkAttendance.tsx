import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Users, Calendar, Search } from 'lucide-react';

export default function MarkAttendance() {
  const [selectedClass, setSelectedClass] = useState('');
  const [attendanceMarked, setAttendanceMarked] = useState<{[key: string]: 'present' | 'absent'}>({});

  const classes = [
    { id: 'cs201', name: 'Data Structures - CS201', time: '09:00 AM' },
    { id: 'cs202', name: 'Algorithms - CS202', time: '11:00 AM' },
    { id: 'cs203', name: 'Database Systems - CS203', time: '02:00 PM' },
  ];

  const students = [
    { id: '1', name: 'Alex Smith', rollNumber: 'CS21B1001', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex' },
    { id: '2', name: 'Priya Sharma', rollNumber: 'CS21B1002', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya' },
    { id: '3', name: 'Raj Patel', rollNumber: 'CS21B1003', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=raj' },
    { id: '4', name: 'Sarah Johnson', rollNumber: 'CS21B1004', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah' },
    { id: '5', name: 'Mike Chen', rollNumber: 'CS21B1005', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike' },
  ];

  const markAttendance = (studentId: string, status: 'present' | 'absent') => {
    setAttendanceMarked(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const saveAttendance = () => {
    // Save attendance logic here
    console.log('Saving attendance:', attendanceMarked);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mark Attendance</h1>
        <p className="text-gray-600">Mark attendance for your classes</p>
      </div>

      {/* Class Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
      >
        <div className="flex items-center mb-4">
          <Calendar className="h-5 w-5 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Select Class</h3>
        </div>
        
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Choose a class...</option>
          {classes.map((class_) => (
            <option key={class_.id} value={class_.id}>
              {class_.name} - {class_.time}
            </option>
          ))}
        </select>
      </motion.div>

      {selectedClass && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200"
        >
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Users className="h-5 w-5 text-blue-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Student List</h3>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    const allPresent = students.reduce((acc, student) => ({
                      ...acc,
                      [student.id]: 'present' as const
                    }), {});
                    setAttendanceMarked(allPresent);
                  }}
                  className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm hover:bg-green-200 transition-colors"
                >
                  Mark All Present
                </button>
                <button
                  onClick={() => setAttendanceMarked({})}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition-colors"
                >
                  Clear All
                </button>
              </div>
            </div>
          </div>
          
          <div className="divide-y divide-gray-200">
            {students.map((student, index) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={student.avatar}
                      alt={student.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h4 className="font-medium text-gray-900">{student.name}</h4>
                      <p className="text-sm text-gray-500">{student.rollNumber}</p>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button
                      onClick={() => markAttendance(student.id, 'present')}
                      className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                        attendanceMarked[student.id] === 'present'
                          ? 'bg-green-600 text-white'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Present
                    </button>
                    <button
                      onClick={() => markAttendance(student.id, 'absent')}
                      className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                        attendanceMarked[student.id] === 'absent'
                          ? 'bg-red-600 text-white'
                          : 'bg-red-100 text-red-700 hover:bg-red-200'
                      }`}
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Absent
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="p-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Present: {Object.values(attendanceMarked).filter(status => status === 'present').length} / {students.length}
              </div>
              <button
                onClick={saveAttendance}
                disabled={Object.keys(attendanceMarked).length === 0}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Save Attendance
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
