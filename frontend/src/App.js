import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ChatRooms from './pages/ChatRooms';
import Chat from './pages/Chat';
import ReportGeneration from './pages/report_generation';
import VerifyOtp from './pages/VerifyOtp';
import AdminDashboard from './pages/AdminDashboard';
import PaymentPage from './pages/PaymentPage';
import TermsAndConditions from './pages/TermsAndConditions';
import UserHistory from './pages/UserHistory';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkAuth = () => {
    const token = localStorage.getItem('authToken');
    setIsAuthenticated(!!token);
    setLoading(false);
  };

  useEffect(() => {
    checkAuth();
    const handleStorageChange = () => checkAuth();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Dedicated logout handler to clear tokens and flip state instantly
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  if (loading) return <div className="app-loading">Loading...</div>;

  return (
    <Router>
      <Routes>
        {/* Auth Routes - Redirect to dashboard only if actually authenticated */}
        <Route path="/login" element={!isAuthenticated ? <Login onLoginSuccess={checkAuth} /> : <Navigate to="/dashboard" />} />
        <Route path="/signup" element={!isAuthenticated ? <Signup /> : <Navigate to="/dashboard" />} />
        <Route path="/verify-otp" element={!isAuthenticated ? <VerifyOtp /> : <Navigate to="/dashboard" />} />

        {/* Protected Routes - Pass handleLogout down so pages can trigger it */}
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/chat-rooms" element={isAuthenticated ? <ChatRooms onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/chat/:roomId" element={isAuthenticated ? <Chat onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/report_generation" element={isAuthenticated ? <ReportGeneration onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/payment" element={isAuthenticated ? <PaymentPage onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/terms" element={isAuthenticated ? <TermsAndConditions onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/history" element={isAuthenticated ? <UserHistory onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/admin" element={isAuthenticated ? <AdminDashboard onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;