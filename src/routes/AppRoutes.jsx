import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from '../pages/Home';
import Services from '../pages/Services';
import WorkersList from '../pages/WorkersList';
import BookingDetails from '../pages/BookingDetails';
import Payment from '../pages/Payment';
import BookingConfirmation from '../pages/BookingConfirmation';
import Tracking from '../pages/Tracking';
import Rating from '../pages/Rating';
import ChatSupport from '../pages/ChatSupport';
import Profile from '../pages/Profile';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import WorkerDashboard from '../pages/WorkerDashboard';
import AboutUs from '../pages/AboutUs';
import Contact from '../pages/Contact';
import BookingFlow from '../pages/BookingFlow';
import LiveTracking from '../pages/LiveTracking';
import BookingHistory from '../pages/BookingHistory';
import WorkerProfile from '../pages/WorkerProfile';

export function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/workers-list" element={<WorkersList />} />
        <Route path="/booking-details" element={<BookingDetails />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/payment/:bookingId" element={<Payment />} />
        <Route path="/booking-confirmation" element={<BookingConfirmation />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/tracking/:bookingId" element={<LiveTracking />} />
        <Route path="/rating" element={<Rating />} />
        <Route path="/chat-support" element={<ChatSupport />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/worker-dashboard" element={<WorkerDashboard />} />
        <Route path="/booking-flow" element={<BookingFlow />} />
        <Route path="/booking-history" element={<BookingHistory />} />
        <Route path="/worker-profile" element={<WorkerProfile />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
