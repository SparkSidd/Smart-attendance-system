import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Search,
  BookOpen,
  Clock,
  Users,
  Shield,
  Smartphone,
  GraduationCap
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const FAQ: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedItem, setExpandedItem] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All', icon: BookOpen },
    { id: 'attendance', label: 'Attendance', icon: Clock },
    { id: 'account', label: 'Account', icon: Users },
    { id: 'technical', label: 'Technical', icon: Smartphone },
    { id: 'academic', label: 'Academic', icon: GraduationCap },
    { id: 'privacy', label: 'Privacy', icon: Shield }
  ];

  const faqs = [
    {
      id: 1,
      category: 'attendance',
      question: 'How is my attendance calculated?',
      answer: 'Your attendance is calculated based on the total number of classes you attend divided by the total number of classes conducted. The system tracks your presence in real-time and updates your attendance percentage automatically.',
      tags: ['calculation', 'percentage']
    },
    {
      id: 2,
      category: 'attendance',
      question: 'What happens if I miss a class?',
      answer: 'If you miss a class, it will be marked as absent in your record. This affects your overall attendance percentage. However, you can apply for legitimate absences through the system for medical or other valid reasons.',
      tags: ['absent', 'leave']
    },
    {
      id: 3,
      category: 'account',
      question: 'How do I reset my password?',
      answer: 'To reset your password, click on the "Forgot Password" link on the login page. Enter your registered email address, and you will receive instructions to reset your password via email.',
      tags: ['password', 'reset', 'login']
    },
    {
      id: 4,
      category: 'technical',
      question: 'Why is the app not working on my phone?',
      answer: 'Ensure you have a stable internet connection and the latest version of your browser. The SIGIL system is optimized for modern browsers. Try clearing your browser cache or using a different browser if issues persist.',
      tags: ['mobile', 'browser', 'troubleshooting']
    },
    {
      id: 5,
      category: 'academic',
      question: 'How are XP points calculated?',
      answer: 'XP points are awarded based on various activities: attending classes (10 XP), being on time (5 XP), perfect weekly attendance (50 XP), and completing achievements (varies). These points contribute to your level and rank.',
      tags: ['points', 'gamification', 'rewards']
    },
    {
      id: 6,
      category: 'attendance',
      question: 'Can I check in late to a class?',
      answer: 'Yes, you can check in late, but there may be a penalty applied to your attendance score depending on how late you arrive. The system records the exact time of check-in for accuracy.',
      tags: ['late', 'check-in', 'penalty']
    },
    {
      id: 7,
      category: 'privacy',
      question: 'How is my data protected?',
      answer: 'Your personal data is encrypted and stored securely. We follow industry-standard security practices and comply with data protection regulations. Your attendance data is only accessible to authorized faculty and administrators.',
      tags: ['security', 'encryption', 'data protection']
    },
    {
      id: 8,
      category: 'academic',
      question: 'What are achievements and how do I unlock them?',
      answer: 'Achievements are special rewards you earn by meeting specific criteria like maintaining perfect attendance, being consistently punctual, or reaching attendance milestones. Each achievement gives you bonus XP points.',
      tags: ['achievements', 'unlock', 'milestones']
    },
    {
      id: 9,
      category: 'technical',
      question: 'Can I use SIGIL offline?',
      answer: 'SIGIL requires an internet connection for real-time attendance tracking and data synchronization. However, you can view your previously loaded data when offline, but no new attendance can be recorded.',
      tags: ['offline', 'internet', 'synchronization']
    },
    {
      id: 10,
      category: 'account',
      question: 'How do I update my profile information?',
      answer: 'Go to the Profile section in your dashboard. You can update your contact information, emergency contacts, and other personal details. Some information may require admin approval to change.',
      tags: ['profile', 'update', 'personal information']
    },
    {
      id: 11,
      category: 'attendance',
      question: 'What is the minimum attendance requirement?',
      answer: 'The university requires a minimum of 75% attendance for all subjects. Students with less than 75% attendance may not be eligible to appear for examinations and may need to repeat the course.',
      tags: ['minimum', 'requirement', '75%']
    },
    {
      id: 12,
      category: 'academic',
      question: 'How does the leaderboard work?',
      answer: 'The leaderboard ranks students based on their overall attendance percentage, XP points, and achievements. It updates in real-time and you can compete with your classmates to maintain top positions.',
      tags: ['leaderboard', 'ranking', 'competition']
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleExpand = (id: number) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'attendance':
        return 'bg-green-100 text-green-700';
      case 'account':
        return 'bg-blue-100 text-blue-700';
      case 'technical':
        return 'bg-purple-100 text-purple-700';
      case 'academic':
        return 'bg-orange-100 text-orange-700';
      case 'privacy':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                <HelpCircle className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Frequently Asked Questions
              </h1>
            </div>
            <p className="text-gray-600 text-lg">Find answers to common questions about SIGIL</p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Search FAQs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-12 h-12 text-lg"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                        selectedCategory === category.id
                          ? 'bg-purple-600 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <category.icon className="w-4 h-4" />
                      {category.label}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
              >
                <Card className="shadow-lg border-0 hover:shadow-xl transition-all duration-300">
                  <CardHeader 
                    className="cursor-pointer"
                    onClick={() => toggleExpand(faq.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mt-1">
                          <HelpCircle className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg font-semibold text-gray-900 text-left">
                            {faq.question}
                          </CardTitle>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge className={`text-xs ${getCategoryColor(faq.category)}`}>
                              {categories.find(c => c.id === faq.category)?.label}
                            </Badge>
                            <div className="flex gap-1">
                              {faq.tags.slice(0, 2).map((tag, tagIndex) => (
                                <Badge key={tagIndex} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ml-4">
                        {expandedItem === faq.id ? (
                          <ChevronUp className="w-5 h-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-500" />
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  
                  {expandedItem === faq.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <CardContent className="pt-0 pb-6">
                        <div className="ml-11 space-y-3">
                          <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                          
                          {faq.tags.length > 2 && (
                            <div className="flex flex-wrap gap-1">
                              {faq.tags.slice(2).map((tag, tagIndex) => (
                                <Badge key={tagIndex} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredFAQs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-12"
            >
              <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No FAQs found</h3>
              <p className="text-gray-500">Try adjusting your search terms or category filter</p>
            </motion.div>
          )}

          {/* Contact Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card className="shadow-lg border-0 bg-gradient-to-r from-blue-50 to-purple-50">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Still need help?</h3>
                <p className="text-gray-600 mb-4">
                  Can't find what you're looking for? Our support team is here to help you.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <div className="bg-white p-4 rounded-lg shadow">
                    <div className="text-sm text-gray-600">Email Support</div>
                    <div className="font-semibold text-blue-600">support@techuniversity.edu</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow">
                    <div className="text-sm text-gray-600">Help Desk</div>
                    <div className="font-semibold text-purple-600">+1 (555) 123-4567</div>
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

export default FAQ;
