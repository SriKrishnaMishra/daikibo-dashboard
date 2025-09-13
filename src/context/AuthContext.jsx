import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (username, password) => {
    setLoading(true);
    // Simulate API call to internal authentication server
    return new Promise((resolve) => {
      setTimeout(() => {
        if (username && password) {
          const userData = {
            id: Math.random().toString(36).substr(2, 9),
            name: username,
            email: `${username}@daikibo.com`,
            role: username.toLowerCase().includes('admin') ? 'admin' : 'operator',
            department: username.toLowerCase().includes('maintenance') ? 'Maintenance' : 'Operations',
            lastLogin: new Date(),
          };
          setUser(userData);
          setLoading(false);
          resolve({ success: true, user: userData });
        } else {
          setLoading(false);
          resolve({ success: false, error: 'Invalid credentials' });
        }
      }, 1000); // Simulate network delay
    });
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
