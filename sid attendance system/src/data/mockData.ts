import { Subject, LeaderboardEntry, Achievement, Notice, AttendanceRecord } from '@/types';

export const mockUser = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex.johnson@university.edu',
  role: 'student' as const,
  registrationNumber: 'CS2021001',
  department: 'Computer Science',
  year: '2024',
  avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
};

export const mockSubjects: Subject[] = [
  {
    id: '1',
    name: 'Data Structures',
    totalClasses: 45,
    attendedClasses: 42,
    percentage: 93,
    color: '#007AFF'
  },
  {
    id: '2',
    name: 'Algorithms',
    totalClasses: 40,
    attendedClasses: 35,
    percentage: 88,
    color: '#34C759'
  },
  {
    id: '3',
    name: 'Database Systems',
    totalClasses: 38,
    attendedClasses: 30,
    percentage: 79,
    color: '#FF9500'
  },
  {
    id: '4',
    name: 'Software Engineering',
    totalClasses: 42,
    attendedClasses: 38,
    percentage: 90,
    color: '#AF52DE'
  },
  {
    id: '5',
    name: 'Machine Learning',
    totalClasses: 35,
    attendedClasses: 25,
    percentage: 71,
    color: '#FF3B30'
  }
];

export const mockLeaderboard: LeaderboardEntry[] = [
  {
    id: '1',
    name: 'Emma Wilson',
    points: 2847,
    percentage: 97,
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    rank: 1
  },
  {
    id: '2',
    name: 'Michael Chen',
    points: 2756,
    percentage: 95,
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    rank: 2
  },
  {
    id: '3',
    name: 'Sarah Davis',
    points: 2689,
    percentage: 94,
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    rank: 3
  },
  {
    id: '4',
    name: 'Alex Johnson',
    points: 2584,
    percentage: 87,
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    rank: 4
  },
  {
    id: '5',
    name: 'David Rodriguez',
    points: 2456,
    percentage: 86,
    avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    rank: 5
  }
];

export const mockAchievements: Achievement[] = [
  {
    id: '1',
    title: 'Perfect Week',
    description: 'Attended all classes for a week',
    icon: '🏆',
    unlocked: true,
    points: 100
  },
  {
    id: '2',
    title: 'Attendance Streak',
    description: '30 consecutive days of attendance',
    icon: '🔥',
    unlocked: true,
    points: 250
  },
  {
    id: '3',
    title: 'Class Hero',
    description: 'Top 3 attendance in your class',
    icon: '🦸',
    unlocked: false,
    points: 500
  },
  {
    id: '4',
    title: 'Early Bird',
    description: 'Arrived early 20 times',
    icon: '🌅',
    unlocked: true,
    points: 150
  }
];

export const mockNotices: Notice[] = [
  {
    id: '1',
    title: 'Midterm Examinations',
    content: 'Midterm examinations will be conducted from March 15-25, 2024. All students must maintain 75% attendance to be eligible.',
    date: '2024-03-10',
    priority: 'high',
    type: 'announcement'
  },
  {
    id: '2',
    title: 'Tech Fest Registration',
    content: 'Annual tech fest registration is now open. Register by March 20, 2024.',
    date: '2024-03-08',
    priority: 'medium',
    type: 'event'
  },
  {
    id: '3',
    title: 'Library Hours Extended',
    content: 'Library hours have been extended until 11 PM during exam season.',
    date: '2024-03-05',
    priority: 'low',
    type: 'announcement'
  }
];

export const mockAttendanceHistory: AttendanceRecord[] = [
  // September 2025 - Current month
  {
    id: '1',
    date: '2025-09-02',
    subject: 'Data Structures',
    status: 'present',
    points: 10
  },
  {
    id: '2',
    date: '2025-09-02',
    subject: 'Algorithms',
    status: 'present',
    points: 10
  },
  {
    id: '3',
    date: '2025-09-03',
    subject: 'Database Systems',
    status: 'present',
    points: 10
  },
  {
    id: '4',
    date: '2025-09-03',
    subject: 'Software Engineering',
    status: 'present',
    points: 10
  },
  {
    id: '5',
    date: '2025-09-01',
    subject: 'Machine Learning',
    status: 'absent',
    points: 0
  },
  {
    id: '6',
    date: '2025-09-01',
    subject: 'Data Structures',
    status: 'present',
    points: 10
  },
  {
    id: '7',
    date: '2025-09-04',
    subject: 'Algorithms',
    status: 'absent',
    points: 0
  },
  {
    id: '8',
    date: '2025-09-05',
    subject: 'Database Systems',
    status: 'present',
    points: 10
  },
  {
    id: '9',
    date: '2025-09-05',
    subject: 'Software Engineering',
    status: 'present',
    points: 10
  },
  {
    id: '10',
    date: '2025-09-06',
    subject: 'Machine Learning',
    status: 'present',
    points: 10
  },
  {
    id: '11',
    date: '2025-09-06',
    subject: 'Data Structures',
    status: 'present',
    points: 10
  },
  {
    id: '12',
    date: '2025-09-09',
    subject: 'Algorithms',
    status: 'absent',
    points: 0
  },
  {
    id: '13',
    date: '2025-09-09',
    subject: 'Database Systems',
    status: 'absent',
    points: 0
  },
  {
    id: '14',
    date: '2025-09-10',
    subject: 'Software Engineering',
    status: 'present',
    points: 10
  },
  {
    id: '15',
    date: '2025-09-11',
    subject: 'Machine Learning',
    status: 'present',
    points: 10
  },
  {
    id: '16',
    date: '2025-09-11',
    subject: 'Data Structures',
    status: 'late',
    points: 5
  }
];

export const weeklyTrendData = [
  { week: 'Week 1', student: 85, classAverage: 78 },
  { week: 'Week 2', student: 90, classAverage: 82 },
  { week: 'Week 3', student: 87, classAverage: 80 },
  { week: 'Week 4', student: 92, classAverage: 85 },
  { week: 'Week 5', student: 88, classAverage: 83 },
  { week: 'Week 6', student: 94, classAverage: 87 },
];