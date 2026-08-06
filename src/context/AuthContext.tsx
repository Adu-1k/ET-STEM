import React, { createContext, useContext, useState } from 'react';
import { User, UserRole } from '../types';
import {
  MOCK_CURRENT_USER_STUDENT,
  MOCK_CURRENT_USER_MENTOR,
  MOCK_CURRENT_USER_ADMIN,
} from '../data/mockData';

interface AuthContextType {
  user: User | null;
  role: UserRole;
  login: (requestedRole: UserRole, email?: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('guest');
  const [user, setUser] = useState<User | null>(null);

  const login = (requestedRole: UserRole, email?: string) => {
    setRole(requestedRole);
    if (requestedRole === 'student') {
      setUser({ ...MOCK_CURRENT_USER_STUDENT, email: email || MOCK_CURRENT_USER_STUDENT.email });
    } else if (requestedRole === 'mentor') {
      setUser({ ...MOCK_CURRENT_USER_MENTOR, email: email || MOCK_CURRENT_USER_MENTOR.email });
    } else if (requestedRole === 'admin') {
      setUser({ ...MOCK_CURRENT_USER_ADMIN, email: email || MOCK_CURRENT_USER_ADMIN.email });
    }
  };

  const logout = () => {
    setRole('guest');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
