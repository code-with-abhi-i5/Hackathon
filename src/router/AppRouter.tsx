import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';

// Pages
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { ComplaintsListPage } from '@/pages/ComplaintsListPage';
import { ComplaintDetailPage } from '@/pages/ComplaintDetailPage';
import { NewComplaintPage } from '@/pages/NewComplaintPage';

/**
 * App Router Configuration
 * Set up all routes and layouts
 */
export function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/complaints"
            element={
              <ProtectedRoute>
                <ComplaintsListPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/complaints/new"
            element={
              <ProtectedRoute>
                <NewComplaintPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/complaints/:id"
            element={
              <ProtectedRoute>
                <ComplaintDetailPage />
              </ProtectedRoute>
            }
          />

          {/* Catch all - redirect to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default AppRouter;
