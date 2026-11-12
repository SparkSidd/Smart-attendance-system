import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, List, Search, Filter } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockAttendanceHistory } from '@/data/mockData';

const AttendanceHistory: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Generate calendar data for the current month
  const generateCalendarData = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const calendar = [];
    const current = new Date(startDate);
    
    while (current <= lastDay || current.getDay() !== 0) {
      calendar.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    
    return calendar;
  };

  const getDateStatus = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    const records = mockAttendanceHistory.filter(record => record.date === dateStr);
    
    if (records.length === 0) return 'no-class';
    if (records.every(record => record.status === 'present')) return 'all-present';
    if (records.some(record => record.status === 'present')) return 'partial';
    return 'absent';
  };

  const getDateColor = (status: string) => {
    switch (status) {
      case 'all-present': 
        return 'bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-xl shadow-green-300/50 border-2 border-green-400/30';
      case 'partial': 
        return 'bg-gradient-to-br from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white shadow-xl shadow-amber-300/50 border-2 border-amber-400/30';
      case 'absent': 
        return 'bg-gradient-to-br from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white shadow-xl shadow-red-300/50 border-2 border-red-400/30';
      default: 
        return 'bg-gradient-to-br from-slate-100 to-gray-200 hover:from-slate-200 hover:to-gray-300 text-slate-600 border-2 border-slate-200/50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'all-present': return '✓';
      case 'partial': return '⚠';
      case 'absent': return '✗';
      default: return '';
    }
  };

  const filteredHistory = mockAttendanceHistory.filter(record =>
    record.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="min-h-screen gradient-mesh p-6 relative overflow-hidden">
        {/* Floating aesthetic elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-64 h-64 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating-effect"></div>
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 floating-effect" style={{animationDelay: '3s'}}></div>
        </div>

        <div className="space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div 
              className="flex justify-center mb-4"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 via-purple-600 to-green-500 rounded-3xl flex items-center justify-center modern-shadow-lg glow-effect">
                <Calendar className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent mb-2">
              Attendance History
            </h1>
            <p className="text-gray-600 text-lg">Track your attendance patterns and history</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="morphism-card modern-shadow-lg border-0">
              <CardContent className="p-8">
                <Tabs defaultValue="calendar" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="calendar" className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Calendar View
                    </TabsTrigger>
                    <TabsTrigger value="list" className="flex items-center gap-2">
                      <List className="w-4 h-4" />
                      List View
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="calendar" className="mt-6">
                    <div className="grid grid-cols-7 gap-2 mb-4">
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="p-2 text-center text-sm font-medium text-gray-600">
                          {day}
                        </div>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-7 gap-2">
                      {generateCalendarData().map((date, index) => {
                        const status = getDateStatus(date);
                        const isCurrentMonth = date.getMonth() === new Date().getMonth();
                        
                        return (
                          <motion.button
                            key={index}
                            onClick={() => setSelectedDate(date.toISOString().split('T')[0])}
                            className={`
                              relative p-4 rounded-2xl text-sm font-semibold transition-all duration-300 
                              ${isCurrentMonth ? getDateColor(status) : 'morphism-card text-gray-400'} 
                              ${selectedDate === date.toISOString().split('T')[0] ? 'ring-2 ring-purple-400 ring-offset-2' : ''}
                              hover:scale-105 hover:z-10 modern-shadow
                              flex flex-col items-center justify-center gap-1 min-h-[60px]
                            `}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.01 }}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <span className="text-lg font-bold">{date.getDate()}</span>
                            {isCurrentMonth && status !== 'no-class' && (
                              <span className="text-xs opacity-80">{getStatusIcon(status)}</span>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>

                    <motion.div 
                      className="flex items-center justify-center gap-8 mt-8 p-6 morphism-card rounded-2xl modern-shadow"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full shadow-xl shadow-green-300/50 border-2 border-green-400/30"></div>
                        <span className="text-sm font-semibold text-gray-700">All Present ✓</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full shadow-xl shadow-amber-300/50 border-2 border-amber-400/30"></div>
                        <span className="text-sm font-semibold text-gray-700">Partial ⚠</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-gradient-to-br from-red-500 to-rose-600 rounded-full shadow-xl shadow-red-300/50 border-2 border-red-400/30"></div>
                        <span className="text-sm font-semibold text-gray-700">Absent ✗</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-gradient-to-br from-slate-100 to-gray-200 rounded-full border-2 border-slate-200/50"></div>
                        <span className="text-sm font-semibold text-gray-700">No Class</span>
                      </div>
                    </motion.div>
                  </TabsContent>

                  <TabsContent value="list" className="mt-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <Input
                          placeholder="Search by subject..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <Button variant="outline" className="flex items-center gap-2">
                        <Filter className="w-4 h-4" />
                        Filter
                      </Button>
                    </div>

                    <div className="space-y-3">
                      {filteredHistory.map((record, index) => (
                        <motion.div
                          key={record.id}
                          className="flex items-center justify-between p-6 morphism-card rounded-2xl hover:scale-102 transition-all duration-300 modern-shadow card-hover"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ y: -2 }}
                        >
                          <div>
                            <h4 className="font-bold text-gray-800 text-lg">{record.subject}</h4>
                            <p className="text-sm text-gray-600 font-medium">
                              {new Date(record.date).toLocaleDateString('en-US', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge 
                              className={
                                record.status === 'present' 
                                  ? 'bg-gradient-to-r from-green-100 to-green-200 text-green-800 border-green-300 font-semibold' 
                                  : record.status === 'late'
                                  ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 border-yellow-300 font-semibold'
                                  : 'bg-gradient-to-r from-red-100 to-red-200 text-red-800 border-red-300 font-semibold'
                              }
                            >
                              {record.status === 'present' && '✓ '}
                              {record.status === 'late' && '⚠ '}
                              {record.status === 'absent' && '✗ '}
                              {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                            </Badge>
                            {record.points && (
                              <span className="text-sm font-bold text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                                +{record.points} pts
                              </span>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default AttendanceHistory;