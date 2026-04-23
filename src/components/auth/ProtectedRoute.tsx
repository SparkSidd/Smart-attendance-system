import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'student' | 'teacher';
  allowedRoles?: Array<'student' | 'teacher'>;
}

export default function ProtectedRoute({ children, requiredRole, allowedRoles }: ProtectedRouteProps) {
  const { user } = useAuth();
  const location = useLocation();

  const normalizedAllowedRoles = allowedRoles ?? (requiredRole ? [requiredRole] : undefined);

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (normalizedAllowedRoles && !normalizedAllowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'student' ? '/student' : '/teacher'} replace />;
  }

  return <>{children}</>;
}
