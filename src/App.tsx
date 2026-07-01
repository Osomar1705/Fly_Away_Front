import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import FlightSearch from './components/FlightSearch';
import MyBookings from './components/MyBookings';
import { getAuthToken } from './api';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const token = getAuthToken();
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/flights" element={
          <ProtectedRoute>
            <FlightSearch />
          </ProtectedRoute>
        } />
        <Route path="/my-bookings" element={
          <ProtectedRoute>
            <MyBookings />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
