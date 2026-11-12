import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Users, 
  Calendar, 
  BarChart3,
  Plus,
  Edit,
  Search,
  Filter,
  GraduationCap,
  Clock,
  MapPin,
  TrendingUp,
  FileText
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const Subjects: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSemester, setFilterSemester] = useState('all');

  const subjectsData = [
    {
      id: 1,
      code: 'CS301',
      name: 'Data Structures',
      semester: '3rd Semester',
      students: 35,
      totalClasses: 42,
      completedClasses: 38,
      avgAttendance: 93.2,
      room: 'Lab-101',
      schedule: 'Mon, Thu 9:00-10:30',
      credits: 4,
      type: 'Core',
      progress: 90,
      status: 'active'
    },
    {
      id: 2,
      code: 'CS302',
      name: 'Algorithms',
      semester: '3rd Semester',
      students: 38,
      totalClasses: 40,
      completedClasses: 35,
      avgAttendance: 88.7,
      room: 'CR-205',
      schedule: 'Mon 11:00-12:30, Fri 15:00-16:30',
      credits: 4,
      type: 'Core',
      progress: 87,
      status: 'active'
    },
    {
      id: 3,
      code: 'CS303',
      name: 'Database Systems',
      semester: '4th Semester',
      students: 32,
      totalClasses: 38,
      completedClasses: 30,
      avgAttendance: 84.1,
      room: 'Lab-102',
      schedule: 'Tue 14:00-15:30',
      credits: 3,
      type: 'Core',
      progress: 79,
      status: 'active'
    },
    {
      id: 4,
      code: 'CS304',
      name: 'Software Engineering',
      semester: '4th Semester',
      students: 40,
      totalClasses: 35,
      completedClasses: 28,
      avgAttendance: 76.3,
      room: 'CR-301',
      schedule: 'Wed 10:00-11:30',
      credits: 4,
      type: 'Core',
      progress: 80,
      status: 'active'
    },
    {
      id: 5,
      code: 'CS401',
      name: 'Machine Learning',
      semester: '5th Semester',
      students: 28,
      totalClasses: 30,
      completedClasses: 25,
      avgAttendance: 91.5,
      room: 'Lab-201',
      schedule: 'Thu 11:00-12:30',
      credits: 3,
      type: 'Elective',
      progress: 83,
      status: 'active'
    },
    {
      id: 6,
      code: 'CS205',
      name: 'Computer Networks',
      semester: '2nd Semester',
      students: 45,
      totalClasses: 36,
      completedClasses: 36,
      avgAttendance: 85.2,
      room: 'CR-102',
      schedule: 'Completed',
      credits: 3,
      type: 'Core',
      progress: 100,
      status: 'completed'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'completed':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'upcoming':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Core':
        return 'bg-purple-100 text-purple-700';
      case 'Elective':
        return 'bg-orange-100 text-orange-700';
      case 'Lab':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getAttendanceColor = (attendance: number) => {
    if (attendance >= 90) return 'text-green-600';
    if (attendance >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredSubjects = subjectsData.filter(subject => {
    const matchesSearch = subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         subject.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSemester = filterSemester === 'all' || subject.semester === filterSemester;
    return matchesSearch && matchesSemester;
  });

  const totalStudents = subjectsData.reduce((sum, subject) => sum + subject.students, 0);
  const avgAttendance = subjectsData.reduce((sum, subject) => sum + subject.avgAttendance, 0) / subjectsData.length;
  const activeSubjects = subjectsData.filter(s => s.status === 'active').length;
  const totalCredits = subjectsData.filter(s => s.status === 'active').reduce((sum, subject) => sum + subject.credits, 0);

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-center md:justify-between"
          >
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Subjects & Classes
              </h1>
              <p className="text-gray-600 mt-2">Manage your subjects and track class progress</p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Export
              </Button>
              <Button className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600">
                <Plus className="w-4 h-4" />
                Add Subject
              </Button>
            </div>
          </motion.div>

          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm">Active Subjects</p>
                      <p className="text-3xl font-bold">{activeSubjects}</p>
                      <p className="text-blue-200 text-sm">This semester</p>
                    </div>
                    <BookOpen className="w-8 h-8 text-blue-200" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="shadow-lg border-0 bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100 text-sm">Total Students</p>
                      <p className="text-3xl font-bold">{totalStudents}</p>
                      <p className="text-green-200 text-sm">Across all subjects</p>
                    </div>
                    <Users className="w-8 h-8 text-green-200" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="shadow-lg border-0 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100 text-sm">Avg Attendance</p>
                      <p className="text-3xl font-bold">{avgAttendance.toFixed(1)}%</p>
                      <p className="text-purple-200 text-sm flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        +2.3% from last month
                      </p>
                    </div>
                    <BarChart3 className="w-8 h-8 text-purple-200" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="shadow-lg border-0 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100 text-sm">Total Credits</p>
                      <p className="text-3xl font-bold">{totalCredits}</p>
                      <p className="text-orange-200 text-sm">Teaching load</p>
                    </div>
                    <GraduationCap className="w-8 h-8 text-orange-200" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search subjects by name or code..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterSemester} onValueChange={setFilterSemester}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by semester" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Semesters</SelectItem>
                      <SelectItem value="2nd Semester">2nd Semester</SelectItem>
                      <SelectItem value="3rd Semester">3rd Semester</SelectItem>
                      <SelectItem value="4th Semester">4th Semester</SelectItem>
                      <SelectItem value="5th Semester">5th Semester</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Subjects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSubjects.map((subject, index) => (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                <Card className="shadow-lg border-0 hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-bold text-gray-900">{subject.code}</h3>
                          <Badge className={`text-xs ${getStatusColor(subject.status)}`}>
                            {subject.status.toUpperCase()}
                          </Badge>
                        </div>
                        <h4 className="text-lg font-semibold text-gray-700">{subject.name}</h4>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>{subject.semester}</span>
                          <Badge className={`text-xs ${getTypeColor(subject.type)}`}>
                            {subject.type}
                          </Badge>
                          <span>{subject.credits} Credits</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="w-4 h-4 text-blue-600" />
                          <span className="font-medium">{subject.students} Students</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-green-600" />
                          <span>{subject.completedClasses}/{subject.totalClasses} Classes</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-purple-600" />
                          <span>{subject.room}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-orange-600" />
                          <span className="text-xs">{subject.schedule}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Course Progress</span>
                        <span className="font-semibold">{subject.progress}%</span>
                      </div>
                      <Progress value={subject.progress} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Average Attendance</span>
                        <span className={`font-semibold ${getAttendanceColor(subject.avgAttendance)}`}>
                          {subject.avgAttendance}%
                        </span>
                      </div>
                      <Progress value={subject.avgAttendance} className="h-2" />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <FileText className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        Analytics
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredSubjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-12"
            >
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No subjects found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Subjects;
