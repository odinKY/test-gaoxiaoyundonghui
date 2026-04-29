import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const auth = useAuth();

  const token = localStorage.getItem('token');
  if (!auth.isAuthenticated() && !token) {
    return <Navigate to="/login" replace />;
  }

  let userRole = auth.getUserRole();
  if (!userRole) {
    try {
      const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
      userRole = storedUser.roleCode;
    } catch (e) {
      userRole = null;
    }
  }

  if (allowedRoles && userRole && !allowedRoles.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
