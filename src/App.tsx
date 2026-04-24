import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { ProtectedRoute, GuestRoute } from '@/components/RouteGuards';
import AppLayout from '@/components/layout/AppLayout';
import Login from '@/pages/auth/Login';
import Home from '@/pages/home/Home';
import TrackingPage from '@/pages/tracking/Tracking';
import ProfilePage from '@/pages/profile/Profile';
import LandingPage from '@/pages/landing/LandingPage';
import AboutPage from '@/pages/about/AboutPage';
import ContactPage from '@/pages/contact/ContactPage';
import BookingHistory from '@/pages/history/BookingHistory';
import ProviderOnboarding from '@/pages/provider/Onboarding';

// Placeholders for other pages
const Help = () => <div className="p-8"><h1 className="text-3xl font-bold">Help & Support</h1><p className="text-gray-500">How can we help you today?</p></div>;

function App() {
  const { initialize } = useAuthStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <Router>
      <Routes>
        <Route element={<AppLayout />}>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          
          <Route 
            path="/login" 
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            } 
          />
          
          {/* Protected App Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Home />} />
            <Route path="/bookings" element={<BookingHistory />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/help" element={<Help />} />
            <Route path="/provider/onboarding" element={<ProviderOnboarding />} />
          </Route>
        </Route>

        <Route path="/tracking/:bookingId" element={<TrackingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
