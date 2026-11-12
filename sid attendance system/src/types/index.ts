export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher';
  registrationNumber?: string;
  department?: string;
  year?: string;
  avatar?: string;
  // Teacher-specific fields
  employeeId?: string;
  designation?: string;
  office?: string;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  subject: string;
  status: 'present' | 'absent' | 'late';
  points?: number;
}

export interface Subject {
  id: string;
  name: string;
  totalClasses: number;
  attendedClasses: number;
  percentage: number;
  color: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  percentage: number;
  avatar: string;
  rank: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  points: number;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  priority: 'low' | 'medium' | 'high';
  type: 'announcement' | 'event' | 'reminder';
}