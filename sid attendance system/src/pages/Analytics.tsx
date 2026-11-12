import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Calendar,
  Download,
  Filter,
  PieChart,
  Activity,
  Target,
  Clock
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const Analytics: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('thisMonth');

  const overallStats = {
    totalStudents: 145,
    avgAttendance: 87.5,
    totalClasses: 180,
    attendanceGrowth: +5.2,
    topPerformingClass: 'CS301',
    lowestAttendance: 'CS304'
  };

  const classData = [
    {
      name: 'CS301 - Data Structures',
      students: 35,
      avgAttendance: 93.2,
      totalClasses: 42,
      trend: '+2.1',
      status: 'excellent'
    },
    {
      name: 'CS302 - Algorithms',
      students: 38,
      avgAttendance: 88.7,
      totalClasses: 40,
      trend: '+1.5',
      status: 'good'
    },
    {
      name: 'CS303 - Database Systems',
      students: 32,
      avgAttendance: 84.1,
      totalClasses: 38,
      trend: '-0.8',
      status: 'warning'
    },
    {
      name: 'CS304 - Software Engineering',
      students: 40,
      avgAttendance: 76.3,
      totalClasses: 35,
      trend: '-2.3',
      status: 'critical'
    }
  ];

  const attendanceTrends = [
    { week: 'Week 1', attendance: 92 },
    { week: 'Week 2', attendance: 89 },
    { week: 'Week 3', attendance: 91 },
    { week: 'Week 4', attendance: 87 },
    { week: 'Week 5', attendance: 94 },
    { week: 'Week 6', attendance: 88 },
    { week: 'Week 7', attendance: 90 },
    { week: 'Week 8', attendance: 86 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'good':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'critical':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTrendColor = (trend: string) => {
    return trend.startsWith('+') ? 'text-green-600' : 'text-red-600';
  };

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
                Analytics & Reports
              </h1>
              <p className="text-gray-600 mt-2">Comprehensive insights into attendance patterns and performance</p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="thisWeek">This Week</SelectItem>
                  <SelectItem value="thisMonth">This Month</SelectItem>
                  <SelectItem value="thisYear">This Year</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Report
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
                      <p className="text-blue-100 text-sm">Total Students</p>
                      <p className="text-3xl font-bold">{overallStats.totalStudents}</p>
                      <p className="text-blue-200 text-sm">Across all classes</p>
                    </div>
                    <Users className="w-8 h-8 text-blue-200" />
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
                      <p className="text-green-100 text-sm">Average Attendance</p>
                      <p className="text-3xl font-bold">{overallStats.avgAttendance}%</p>
                      <p className="text-green-200 text-sm flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        +{overallStats.attendanceGrowth}% this month
                      </p>
                    </div>
                    <BarChart3 className="w-8 h-8 text-green-200" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="shadow-lg border-0 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100 text-sm">Total Classes</p>
                      <p className="text-3xl font-bold">{overallStats.totalClasses}</p>
                      <p className="text-orange-200 text-sm">This semester</p>
                    </div>
                    <Calendar className="w-8 h-8 text-orange-200" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="shadow-lg border-0 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100 text-sm">Top Performing</p>
                      <p className="text-2xl font-bold">{overallStats.topPerformingClass}</p>
                      <p className="text-purple-200 text-sm">Data Structures</p>
                    </div>
                    <Target className="w-8 h-8 text-purple-200" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Class Performance */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                    Class Performance Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {classData.map((classItem, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <h3 className="font-medium text-gray-900">{classItem.name}</h3>
                          <Badge className={`text-xs ${getStatusColor(classItem.status)}`}>
                            {classItem.status.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-gray-600">{classItem.students} students</span>
                          <span className={`font-semibold ${getTrendColor(classItem.trend)}`}>
                            {classItem.trend}%
                          </span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Attendance Rate</span>
                          <span className="font-semibold">{classItem.avgAttendance}%</span>
                        </div>
                        <Progress value={classItem.avgAttendance} className="h-2" />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Attendance Trends */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    Weekly Attendance Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {attendanceTrends.map((trend, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">{trend.week}</span>
                        <div className="flex items-center gap-3 flex-1 mx-4">
                          <Progress value={trend.attendance} className="h-2 flex-1" />
                          <span className="text-sm font-semibold text-gray-900 w-12 text-right">
                            {trend.attendance}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-900">Insights</span>
                    </div>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Week 5 shows highest attendance (94%)</li>
                      <li>• Week 8 needs attention (86%)</li>
                      <li>• Overall trend is stable with minor fluctuations</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <Card className="shadow-lg border-0 bg-gradient-to-r from-gray-50 to-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-gray-600" />
                  Quick Analytics Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button variant="outline" className="flex items-center gap-2 justify-start h-auto p-4">
                    <PieChart className="w-5 h-5 text-blue-600" />
                    <div className="text-left">
                      <div className="font-medium">Generate Detailed Report</div>
                      <div className="text-sm text-gray-500">Full semester analysis</div>
                    </div>
                  </Button>
                  
                  <Button variant="outline" className="flex items-center gap-2 justify-start h-auto p-4">
                    <Filter className="w-5 h-5 text-green-600" />
                    <div className="text-left">
                      <div className="font-medium">Custom Filters</div>
                      <div className="text-sm text-gray-500">Advanced filtering options</div>
                    </div>
                  </Button>
                  
                  <Button variant="outline" className="flex items-center gap-2 justify-start h-auto p-4">
                    <Target className="w-5 h-5 text-purple-600" />
                    <div className="text-left">
                      <div className="font-medium">Set Goals</div>
                      <div className="text-sm text-gray-500">Class attendance targets</div>
                    </div>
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

export default Analytics;
