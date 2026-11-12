import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Plus,
  Edit,
  Filter,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Bell
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const ClassSchedule: React.FC = () => {
  const [selectedWeek, setSelectedWeek] = useState(new Date());
  const [viewMode, setViewMode] = useState('week');

  const scheduleData = [
    {
      id: 1,
      subject: 'Data Structures',
      code: 'CS301',
      time: '09:00 - 10:30',
      day: 'Monday',
      room: 'Lab-101',
      students: 35,
      type: 'Lecture',
      color: 'blue'
    },
    {
      id: 2,
      subject: 'Algorithms',
      code: 'CS302',
      time: '11:00 - 12:30',
      day: 'Monday',
      room: 'CR-205',
      students: 38,
      type: 'Theory',
      color: 'green'
    },
    {
      id: 3,
      subject: 'Database Systems',
      code: 'CS303',
      time: '14:00 - 15:30',
      day: 'Tuesday',
      room: 'Lab-102',
      students: 32,
      type: 'Lab',
      color: 'purple'
    },
    {
      id: 4,
      subject: 'Software Engineering',
      code: 'CS304',
      time: '10:00 - 11:30',
      day: 'Wednesday',
      room: 'CR-301',
      students: 40,
      type: 'Theory',
      color: 'orange'
    },
    {
      id: 5,
      subject: 'Data Structures',
      code: 'CS301',
      time: '09:00 - 10:30',
      day: 'Thursday',
      room: 'Lab-101',
      students: 35,
      type: 'Lab',
      color: 'blue'
    },
    {
      id: 6,
      subject: 'Algorithms',
      code: 'CS302',
      time: '15:00 - 16:30',
      day: 'Friday',
      room: 'CR-205',
      students: 38,
      type: 'Tutorial',
      color: 'green'
    }
  ];

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'bg-blue-100 border-blue-300 text-blue-800',
      green: 'bg-green-100 border-green-300 text-green-800',
      purple: 'bg-purple-100 border-purple-300 text-purple-800',
      orange: 'bg-orange-100 border-orange-300 text-orange-800',
      red: 'bg-red-100 border-red-300 text-red-800'
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Lecture':
        return 'bg-blue-100 text-blue-700';
      case 'Lab':
        return 'bg-purple-100 text-purple-700';
      case 'Theory':
        return 'bg-green-100 text-green-700';
      case 'Tutorial':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getClassesForDay = (day: string) => {
    return scheduleData.filter(cls => cls.day === day);
  };

  const getWeekDates = () => {
    const startOfWeek = new Date(selectedWeek);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);
    
    return daysOfWeek.map((_, index) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + index);
      return date;
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedWeek);
    newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    setSelectedWeek(newDate);
  };

  const weekDates = getWeekDates();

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
                Class Schedule
              </h1>
              <p className="text-gray-600 mt-2">Manage your teaching schedule and class timings</p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <Select value={viewMode} onValueChange={setViewMode}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">Week View</SelectItem>
                  <SelectItem value="day">Day View</SelectItem>
                  <SelectItem value="month">Month View</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
              <Button className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600">
                <Plus className="w-4 h-4" />
                Add Class
              </Button>
            </div>
          </motion.div>

          {/* Week Navigation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigateWeek('prev')}
                    className="flex items-center gap-2"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous Week
                  </Button>
                  
                  <div className="text-center">
                    <h2 className="text-xl font-semibold text-gray-900">
                      {formatDate(weekDates[0])} - {formatDate(weekDates[6])}
                    </h2>
                    <p className="text-sm text-gray-600">
                      {weekDates[0].toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigateWeek('next')}
                    className="flex items-center gap-2"
                  >
                    Next Week
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Schedule Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-7 gap-4"
          >
            {daysOfWeek.map((day, dayIndex) => (
              <Card key={day} className="shadow-lg border-0">
                <CardHeader className="pb-3">
                  <CardTitle className="text-center">
                    <div className="font-semibold text-gray-900">{day}</div>
                    <div className="text-sm text-gray-500 font-normal">
                      {formatDate(weekDates[dayIndex])}
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 pt-0">
                  {getClassesForDay(day).length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                      <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No classes scheduled</p>
                    </div>
                  ) : (
                    getClassesForDay(day).map((classItem) => (
                      <motion.div
                        key={classItem.id}
                        whileHover={{ scale: 1.02 }}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${getColorClasses(classItem.color)}`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-sm">{classItem.code}</h3>
                            <Badge className={`text-xs ${getTypeColor(classItem.type)}`}>
                              {classItem.type}
                            </Badge>
                          </div>
                          
                          <p className="text-xs font-medium">{classItem.subject}</p>
                          
                          <div className="space-y-1 text-xs">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{classItem.time}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              <span>{classItem.room}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              <span>{classItem.students} students</span>
                            </div>
                          </div>
                          
                          <div className="flex gap-1 pt-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 px-2 text-xs"
                            >
                              <Edit className="w-3 h-3 mr-1" />
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 px-2 text-xs"
                            >
                              <Bell className="w-3 h-3 mr-1" />
                              Notify
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </CardContent>
              </Card>
            ))}
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="shadow-lg border-0 bg-gradient-to-r from-gray-50 to-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-gray-600" />
                  This Week Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{scheduleData.length}</div>
                    <div className="text-sm text-gray-600">Total Classes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {scheduleData.reduce((sum, cls) => sum + cls.students, 0)}
                    </div>
                    <div className="text-sm text-gray-600">Total Students</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {new Set(scheduleData.map(cls => cls.room)).size}
                    </div>
                    <div className="text-sm text-gray-600">Different Rooms</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {new Set(scheduleData.map(cls => cls.code)).size}
                    </div>
                    <div className="text-sm text-gray-600">Unique Subjects</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default ClassSchedule;
