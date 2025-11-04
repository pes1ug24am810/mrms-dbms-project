// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import { getToken } from '../authService'; // We created this earlier

const ProtectedRoute = ({ children }) => {
  const token = getToken(); // Check if token exists

  if (!token) {
    // If no token, redirect to the public login page
    return <Navigate to="/login" />;
  }

  // If token exists, show the protected component (the DashboardLayout)
  return children; 
};

export default ProtectedRoute;