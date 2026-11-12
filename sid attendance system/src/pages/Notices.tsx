import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Clock, AlertCircle, Info, CheckCircle, X, Plus, Edit } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/context/AuthContext';

const Notices: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Student notices
  const studentNotices = [
    {
      id: 1,
      title: 'Mid-term Examination Schedule Released',
      content: 'The mid-term examination schedule for all subjects has been published. Please check your respective timetables and prepare accordingly.',
      type: 'important',
      date: '2025-09-03',
      time: '10:30 AM',
      author: 'Academic Office',
      isRead: false
    },
    {
      id: 2,
      title: 'Assignment Submission Deadline',
      content: 'Reminder: Data Structures assignment is due tomorrow. Submit your work through the online portal before 11:59 PM.',
      type: 'urgent',
      date: '2025-09-02',
      time: '2:15 PM',
      author: 'Prof. Johnson',
      isRead: false
    },
    {
      id: 3,
      title: 'Library Extended Hours',
      content: 'The library will remain open until 10 PM during exam week to accommodate student study needs.',
      type: 'info',
      date: '2025-09-01',
      time: '9:00 AM',
      author: 'Library Administration',
      isRead: true
    },
    {
      id: 4,
      title: 'Tech Fest 2025 Registration Open',
      content: 'Annual Tech Fest registration is now open. Participate in coding competitions, robotics, and innovation challenges.',
      type: 'event',
      date: '2025-08-30',
      time: '11:45 AM',
      author: 'Student Council',
      isRead: true
    }
  ];

  // Teacher notices
  const teacherNotices = [
    {
      id: 1,
      title: 'Faculty Meeting - Curriculum Update',
      content: 'Mandatory faculty meeting to discuss new curriculum changes and assessment methods. Attendance required.',
      type: 'important',
      date: '2025-09-03',
      time: '3:00 PM',
      author: 'Dean of Engineering',
      isRead: false
    },
    {
      id: 2,
      title: 'Attendance Report Submission',
      content: 'Monthly attendance reports for all subjects must be submitted by end of this week through the faculty portal.',
      type: 'urgent',
      date: '2025-09-02',
      time: '9:30 AM',
      author: 'Academic Administration',
      isRead: false
    },
    {
      id: 3,
      title: 'Research Grant Application Deadline',
      content: 'Research grant applications for the next semester are due by September 15th. Detailed guidelines available on the faculty portal.',
      type: 'info',
      date: '2025-09-01',
      time: '1:20 PM',
      author: 'Research Office',
      isRead: true
    },
    {
      id: 4,
      title: 'New Grading System Implementation',
      content: 'The new automated grading system will be implemented starting next month. Training sessions will be scheduled.',
      type: 'update',
      date: '2025-08-29',
      time: '10:15 AM',
      author: 'IT Department',
      isRead: true
    }
  ];

  // Use role-specific notices
  const notices = user?.role === 'teacher' ? teacherNotices : studentNotices;

  const getNoticeIcon = (type: string) => {
    switch (type) {
      case 'urgent':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'important':
        return <Bell className="w-5 h-5 text-orange-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getNoticeColor = (type: string) => {
    switch (type) {
      case 'urgent':
        return 'border-l-red-500 bg-red-50';
      case 'important':
        return 'border-l-orange-500 bg-orange-50';
      default:
        return 'border-l-blue-500 bg-blue-50';
    }
  };

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case 'urgent':
        return 'destructive';
      case 'important':
        return 'secondary';
      default:
        return 'default';
    }
  };

  const filteredNotices = notices.filter(notice => {
    const matchesSearch = notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notice.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'unread' && !notice.isRead) ||
                         (selectedFilter === 'read' && notice.isRead) ||
                         selectedFilter === notice.type;
    return matchesSearch && matchesFilter;
  });

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Notices & Announcements
            </h1>
            <p className="text-xl text-gray-600">Stay updated with the latest information</p>
          </motion.div>

          {/* Filters and Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4 items-center">
                  <div className="flex-1">
                    <Input
                      placeholder="Search notices..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {['all', 'unread', 'urgent', 'important', 'info'].map((filter) => (
                      <Button
                        key={filter}
                        variant={selectedFilter === filter ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedFilter(filter)}
                        className="capitalize"
                      >
                        {filter}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notices List */}
          <div className="space-y-4">
            {filteredNotices.map((notice, index) => (
              <motion.div
                key={notice.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className={`shadow-lg border-0 border-l-4 ${getNoticeColor(notice.type)} ${!notice.isRead ? 'ring-2 ring-blue-100' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          {getNoticeIcon(notice.type)}
                          <h3 className="text-lg font-semibold text-gray-900">{notice.title}</h3>
                          {!notice.isRead && (
                            <Badge variant="default" className="bg-blue-100 text-blue-700">
                              New
                            </Badge>
                          )}
                          <Badge variant={getBadgeVariant(notice.type)} className="capitalize">
                            {notice.type}
                          </Badge>
                        </div>
                        
                        <p className="text-gray-700 mb-4 leading-relaxed">{notice.content}</p>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {notice.date} at {notice.time}
                          </div>
                          <div>By: {notice.author}</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2 ml-4">
                        {!notice.isRead && (
                          <Button size="sm" variant="outline" className="w-fit">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Mark Read
                          </Button>
                        )}
                        {user?.role === 'teacher' && (
                          <Button size="sm" variant="outline" className="w-fit text-blue-600 hover:text-blue-700">
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                        )}
                        <Button size="sm" variant="ghost" className="w-fit text-gray-400 hover:text-gray-600">
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredNotices.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-12"
            >
              <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No notices found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}

          {/* Role-specific Actions */}
          {user?.role === 'teacher' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="fixed bottom-6 right-6 space-y-3"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-full"
                onClick={() => console.log('Create new notice')}
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Notice
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Notices;
