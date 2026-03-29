import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import Home from './pages/Home';
import Vote from './pages/Vote';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Results from './pages/Results';
import ComplaintPage from './pages/ComplaintPage';
import ProfilePage from './pages/ProfilePage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import SchedulePage from './pages/SchedulePage';
import './App.css';

// Protected route — redirects to login if not logged in
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('userToken');
  if (!token) return <Navigate to="/" />;
  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth page is the first page */}
        <Route path="/" element={<AuthPage />} />

        {/* Protected pages — need login */}
        <Route path="/home" element={
          <ProtectedRoute><Home /></ProtectedRoute>
        } />
        <Route path="/vote" element={
          <ProtectedRoute><Vote /></ProtectedRoute>
        } />
        <Route path="/results" element={<Results />} />
        <Route path="/complaints" element={
          <ProtectedRoute><ComplaintPage /></ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute><ProfilePage /></ProtectedRoute>
        } />
        <Route path="/announcements" element={
          <ProtectedRoute><AnnouncementsPage /></ProtectedRoute>
        } />

        <Route path="/schedule" element={
          <ProtectedRoute><SchedulePage /></ProtectedRoute>
        } />

        {/* Admin pages */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;