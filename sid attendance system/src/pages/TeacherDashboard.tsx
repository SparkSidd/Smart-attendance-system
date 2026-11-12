import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search, 
  Download,
  Plus,
  Bell
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const TeacherDashboard: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('CS301 - Data Structures');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [studentAttendance, setStudentAttendance] = useState<Record<number, string>>({});

  const classes = [
    'CS301 - Data Structures',
    'CS302 - Algorithms', 
    'CS303 - Database Systems',
    'CS304 - Software Engineering'
  ];

  const students = [
    { id: 1, name: 'Alex Johnson', regNo: 'CS2021001', status: 'present' },
    { id: 2, name: 'Sarah Wilson', regNo: 'CS2021002', status: 'present' },
    { id: 3, name: 'Mike Chen', regNo: 'CS2021003', status: 'absent' },
    { id: 4, name: 'Emma Davis', regNo: 'CS2021004', status: 'late' },
    { id: 5, name: 'James Brown', regNo: 'CS2021005', status: 'present' },
    { id: 6, name: 'Lisa Garcia', regNo: 'CS2021006', status: 'present' },
    { id: 7, name: 'David Miller', regNo: 'CS2021007', status: 'absent' },
    { id: 8, name: 'Anna Taylor', regNo: 'CS2021008', status: 'present' },
  ];

  const getStudentStatus = (student: any) => {
    return studentAttendance[student.id] || student.status;
  };

  const stats = {
    totalStudents: students.length,
    present: students.filter(s => getStudentStatus(s) === 'present').length,
    absent: students.filter(s => getStudentStatus(s) === 'absent').length,
    late: students.filter(s => getStudentStatus(s) === 'late').length,
  };

  const toggleAttendance = (studentId: number, newStatus: string) => {
    setStudentAttendance(prev => ({
      ...prev,
      [studentId]: newStatus
    }));
  };

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.regNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-center md:justify-between"
          >
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Mark Attendance
              </h1>
              <p className="text-gray-600 mt-2">Track and manage student attendance efficiently</p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
              <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4" />
                Add Notice
              </Button>
            </div>
          </motion.div>

          {/* Control Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Select Class</label>
                    <Select value={selectedClass} onValueChange={setSelectedClass}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {classes.map(cls => (
                          <SelectItem key={cls} value={cls}>{cls}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Date</label>
                    <Input 
                      type="date" 
                      value={attendanceDate}
                      onChange={(e) => setAttendanceDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Search Students</label>
                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                      <Input 
                        placeholder="Search by name or ID"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="flex items-end">
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      Save Attendance
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 mx-auto mb-2 text-blue-100" />
                  <div className="text-2xl font-bold">{stats.totalStudents}</div>
                  <div className="text-sm text-blue-100">Total Students</div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="shadow-lg border-0 bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-100" />
                  <div className="text-2xl font-bold">{stats.present}</div>
                  <div className="text-sm text-green-100">Present</div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="shadow-lg border-0 bg-gradient-to-br from-red-500 to-red-600 text-white">
                <CardContent className="p-4 text-center">
                  <XCircle className="w-8 h-8 mx-auto mb-2 text-red-100" />
                  <div className="text-2xl font-bold">{stats.absent}</div>
                  <div className="text-sm text-red-100">Absent</div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card className="shadow-lg border-0 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 mx-auto mb-2 text-orange-100" />
                  <div className="text-2xl font-bold">{stats.late}</div>
                  <div className="text-sm text-orange-100">Late</div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Student List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  Student List - {selectedClass}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredStudents.map((student, index) => (
                    <motion.div
                      key={student.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold text-gray-900">{student.name}</div>
                          <div className="text-sm text-gray-600">{student.regNo}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Badge 
                          variant={
                            getStudentStatus(student) === 'present' ? 'default' :
                            getStudentStatus(student) === 'late' ? 'secondary' : 'destructive'
                          }
                          className={
                            getStudentStatus(student) === 'present' ? 'bg-green-100 text-green-700 hover:bg-green-200' :
                            getStudentStatus(student) === 'late' ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' :
                            'bg-red-100 text-red-700 hover:bg-red-200'
                          }
                        >
                          {getStudentStatus(student).toUpperCase()}
                        </Badge>
                        
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant={getStudentStatus(student) === 'present' ? 'default' : 'outline'}
                            onClick={() => toggleAttendance(student.id, 'present')}
                            className="w-8 h-8 p-0"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant={getStudentStatus(student) === 'late' ? 'secondary' : 'outline'}
                            onClick={() => toggleAttendance(student.id, 'late')}
                            className="w-8 h-8 p-0"
                          >
                            <Clock className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant={getStudentStatus(student) === 'absent' ? 'destructive' : 'outline'}
                            onClick={() => toggleAttendance(student.id, 'absent')}
                            className="w-8 h-8 p-0"
                          >
                            <XCircle className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notice Manager - Quick Add */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <Card className="shadow-lg border-0 bg-gradient-to-r from-purple-50 to-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-purple-600" />
                  Quick Notice
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-3">
                  <Input 
                    placeholder="Send a quick notice to students..." 
                    className="flex-1"
                  />
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    Send Notice
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default TeacherDashboard;
