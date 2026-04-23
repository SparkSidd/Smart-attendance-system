import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher';
  avatar?: string;
  rollNumber?: string;
  class?: string;
  level?: number;
  points?: number;
  streak?: number;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const USER_STORAGE_KEY = 'sid-user';
const DEMO_CREDENTIALS = {
  student: { email: 'student@sid.edu', password: 'password' },
  teacher: { email: 'teacher@sid.edu', password: 'password' },
} as const;

function isValidUser(value: unknown): value is User {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<User>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.email === 'string' &&
    (candidate.role === 'student' || candidate.role === 'teacher')
  );
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const normalizedEmail = email.trim().toLowerCase();
    const isTeacher =
      normalizedEmail === DEMO_CREDENTIALS.teacher.email &&
      password === DEMO_CREDENTIALS.teacher.password;
    const isStudent =
      normalizedEmail === DEMO_CREDENTIALS.student.email &&
      password === DEMO_CREDENTIALS.student.password;

    // Mock authentication with explicit demo credentials only.
    if (isTeacher || isStudent) {
      const mockUser: User = {
        id: '1',
        name: isTeacher ? 'Dr. Sarah Johnson' : 'Alex Smith',
        email: normalizedEmail,
        role: isTeacher ? 'teacher' : 'student',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${normalizedEmail}`,
        ...(isTeacher ? {} : {
          rollNumber: 'CS21B1001',
          class: 'CSE-A',
          level: 12,
          points: 2450,
          streak: 15
        })
      };
      setUser(mockUser);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(mockUser));
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(USER_STORAGE_KEY);
  };

  useEffect(() => {
    const savedUser = localStorage.getItem(USER_STORAGE_KEY);
    if (!savedUser) return;

    try {
      const parsed = JSON.parse(savedUser) as unknown;
      if (isValidUser(parsed)) {
        setUser(parsed);
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}


