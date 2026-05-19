import React, { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

const MOCK_USERS = {
  admin: {
    id: '1', name: 'مدير النظام', email: 'admin@village.com', role: 'admin'
  },
  'member-123': {
    id: '123', name: 'أحمد محمد', email: 'ahmed@email.com', role: 'member',
    unitNumber: 'A-25', membershipNumber: 'ELM-2024-001', balance: -1500, status: 'active'
  },
  'security-01': {
    id: 'sec01', name: 'محمد علي - أمن', email: 'security@village.com', role: 'security'
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  const login = useCallback(async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        let foundUser = null;
        if (email === 'admin@village.com' && password === '123456') foundUser = MOCK_USERS.admin;
        else if (email === 'member@village.com' && password === '123456') foundUser = MOCK_USERS['member-123'];
        else if (email === 'security@village.com' && password === '123456') foundUser = MOCK_USERS['security-01'];

        if (foundUser) {
          setUser(foundUser);
          setRole(foundUser.role);
          localStorage.setItem('oasis_user', JSON.stringify(foundUser));
          resolve(foundUser);
        } else {
          reject(new Error('بيانات الدخول غير صحيحة'));
        }
      }, 1000);
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setRole(null);
    localStorage.removeItem('oasis_user');
  }, []);

  React.useEffect(() => {
    const saved = localStorage.getItem('oasis_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      setUser(parsed);
      setRole(parsed.role);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, role, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};