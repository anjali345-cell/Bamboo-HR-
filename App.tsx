
import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { HRProvider } from './context/HRContext';
import Layout from './components/Layout/Layout';

// Lazy loading pages
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const EmployeePage = lazy(() => import('./pages/EmployeePage'));
const AttendancePage = lazy(() => import('./pages/AttendancePage'));
const LeavePage = lazy(() => import('./pages/LeavePage'));
const PayrollPage = lazy(() => import('./pages/PayrollPage'));
const DepartmentPage = lazy(() => import('./pages/DepartmentPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="h-screen flex items-center justify-center">Loading HRMS...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HRProvider>
        <Router>
          <Suspense fallback={<div className="h-screen flex items-center justify-center">Initializing Dashboard...</div>}>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/" element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }>
                <Route index element={<DashboardPage />} />
                <Route path="employees" element={<EmployeePage />} />
                <Route path="attendance" element={<AttendancePage />} />
                <Route path="leaves" element={<LeavePage />} />
                <Route path="payroll" element={<PayrollPage />} />
                <Route path="departments" element={<DepartmentPage />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>
            </Routes>
          </Suspense>
        </Router>
      </HRProvider>
    </AuthProvider>
  );
};

export default App;
