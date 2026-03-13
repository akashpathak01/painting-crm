import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('crm_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email, password) => {
    // In a real app, this would be an API call
    // Demo credentials check
    const demoUsers = {
      'owner@paintcrm.com': 'Owner',
      'sales@paintcrm.com': 'Sales',
      'staff@paintcrm.com': 'Staff'
    };

    if (demoUsers[email] && password === '123456') {
      const newUser = { 
        email, 
        role: demoUsers[email],
        token: 'mock-jwt-token-' + Math.random().toString(36).substring(7)
      };
      setUser(newUser);
      localStorage.setItem('crm_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('crm_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
