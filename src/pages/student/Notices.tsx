import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Calendar, AlertCircle } from 'lucide-react';

export default function Notices() {
  const notices = [
    {
      id: 1,
      title: 'Mid-term Examinations Schedule',
      content: 'Mid-term examinations will be conducted from March 15-22, 2024. Please check your individual timetables.',
      date: '2024-01-10',
      type: 'important',
      author: 'Academic Office'
    },
    {
      id: 2,
      title: 'Holiday Notice - Republic Day',
      content: 'College will remain closed on January 26, 2024 on account of Republic Day.',
      date: '2024-01-08',
      type: 'holiday',
      author: 'Administration'
    },
    {
      id: 3,
      title: 'Library Extended Hours',
      content: 'Library will be open until 10 PM during exam season starting from March 1, 2024.',
      date: '2024-01-05',
      type: 'info',
      author: 'Library'
    },
  ];

  const getNoticeIcon = (type: string) => {
    switch (type) {
      case 'important':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'holiday':
        return <Calendar className="h-5 w-5 text-green-500" />;
      default:
        return <Bell className="h-5 w-5 text-blue-500" />;
    }
  };

  const getNoticeColor = (type: string) => {
    switch (type) {
      case 'important':
        return 'border-l-red-500 bg-red-50';
      case 'holiday':
        return 'border-l-green-500 bg-green-50';
      default:
        return 'border-l-blue-500 bg-blue-50';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Notices & Announcements</h1>
        <p className="text-gray-600">Stay updated with the latest college notifications</p>
      </div>

      <div className="space-y-4">
        {notices.map((notice, index) => (
          <motion.div
            key={notice.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-white rounded-xl p-6 shadow-sm border-l-4 ${getNoticeColor(notice.type)}`}
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 mt-1">
                {getNoticeIcon(notice.type)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{notice.title}</h3>
                  <span className="text-sm text-gray-500">{notice.date}</span>
                </div>
                
                <p className="text-gray-700 mb-3">{notice.content}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">By {notice.author}</span>
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                    notice.type === 'important' 
                      ? 'bg-red-100 text-red-800'
                      : notice.type === 'holiday'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {notice.type.charAt(0).toUpperCase() + notice.type.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
