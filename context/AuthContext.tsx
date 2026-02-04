
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('hrms_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
    // Mock login logic
    if (email === 'admin@hr.com' && pass === 'pass123') {
      const newUser: User = {
        id: 'emp-1',
        email,
        name: 'Sarah Johnson',
        role: 'Admin',
        avatar: 'https://picsum.photos/seed/sarah/100'
      };
      setUser(newUser);
      localStorage.setItem('hrms_user', JSON.stringify(newUser));
      return true;
    }
    if (email === 'emp@hr.com' && pass === 'pass123') {
      const newUser: User = {
        id: 'emp-2',
        email,
        name: 'Michael Chen',
        role: 'Employee',
        avatar: 'https://picsum.photos/seed/michael/100'
      };
      setUser(newUser);
      localStorage.setItem('hrms_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hrms_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
