import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 从 localStorage 加载用户信息
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    const result = await authService.login(username, password);
    const userData = result.data;
    setUser(userData);
    return result;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const isAuthenticated = () => {
    return !!user;
  };

  const getUserRole = () => {
    return user ? user.roleCode : null;
  };

  const isAdmin = () => {
    return user && user.roleCode === 'ROLE_ADMIN';
  };

  const isStudent = () => {
    return user && user.roleCode === 'ROLE_STUDENT';
  };

  const isReferee = () => {
    return user && user.roleCode === 'ROLE_REFEREE';
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated,
    getUserRole,
    isAdmin,
    isStudent,
    isReferee,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
