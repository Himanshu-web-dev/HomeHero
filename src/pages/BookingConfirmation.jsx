import { MainLayout } from '../layouts/MainLayout';
import { Button } from '../components/common/Button';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function BookingConfirmation() {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    // Get booking data from localStorage or state
    const storedPayment = JSON.parse(localStorage.getItem('lastPayment') || '{}');
    const currentBooking = JSON.parse(localStorage.getItem('currentBooking') || '{}');
    
    const confirmData = {
      bookingId: 'BK-' + Date.now(),
      bookingDateTime: new Date().toLocaleString(),
      paymentMethod: storedPayment.method || 'online',
      totalPrice: storedPayment.amount || currentBooking.serviceCharge || 500,
      ...currentBooking,
      worker: currentBooking.worker || {
        name: 'Rajesh Singh',
        image: '👨‍🔧',
        rating: 4.8,
        reviews: 245,
        experience: '10+ years'
      }
    };
    
    setBookingData(confirmData);

    // Save booking to history
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(confirmData);
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!bookingData) {
    return (
      <MainLayout>
        <div className="max-w-7xl mx-auto text-center py-20">
          <p className="text-white text-xl font-bold">Loading confirmation...</p>
        </div>
      </MainLayout>
    );
  }

  const handleTrackWorker = () => {
    navigate('/tracking');
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto pt-20 pb-20">
        {/* Success Animation */}
        <div className="text-center mb-12">
          <div className="inline-block mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-6xl animate-bounce shadow-lg shadow-primary/50">
              ✓
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            Booking <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Confirmed!</span>
          </h1>
          <p className="text-gray-300 text-xl font-bold">Your service booking is confirmed and ready to go.</p>
        </div>

        {/* Confirmation Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Booking ID Card */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 p-8">
            <p className="text-gray-400 text-sm font-bold mb-3">Booking ID</p>
            <p className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent font-black text-3xl">
              {bookingData.bookingId}
            </p>
            <p className="text-gray-400 text-xs font-bold mt-4">Keep this ID for reference</p>
          </div>

          {/* Status Card */}
          <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 rounded-3xl border-2 border-green-500/50 p-8">
            <p className="text-gray-400 text-sm font-bold mb-3">Status</p>
            <p className="text-green-400 font-black text-3xl">✓ CONFIRMED</p>
            <p className="text-green-300 text-xs font-bold mt-4">Your booking is confirmed!</p>
          </div>
        </div>

        {/* Main Details */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 p-8 space-y-6 mb-8">
          {/* Professional Details */}
          <div className="pb-6 border-b border-slate-700">
            <h3 className="text-2xl font-black text-white mb-4">👨‍🔧 Your Professional</h3>
            <div className="flex items-center gap-6">
              <p className="text-6xl">{bookingData.worker.image}</p>
              <div>
                <p className="text-2xl font-black text-white">{bookingData.worker.name}</p>
                <p className="text-gray-400 font-bold">⭐ {bookingData.worker.rating} ({bookingData.worker.reviews} reviews)</p>
                <p className="text-gray-400 font-bold">📞 Phone: +91 98765 43210</p>
                <p className="text-gray-400 font-bold">✓ {bookingData.worker.experience}</p>
              </div>
            </div>
          </div>

          {/* Service Details */}
          <div className="pb-6 border-b border-slate-700">
            <h3 className="text-2xl font-black text-white mb-4">🔧 Service Details</h3>
            <div className="space-y-3">
              <div>
                <p className="text-gray-400 text-sm font-bold">📍 Address</p>
                <p className="text-white font-bold text-lg">{bookingData.address || 'Your address'}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm font-bold">📝 Issue Description</p>
                <p className="text-white font-bold text-lg">{bookingData.problemDescription || 'Service booking'}</p>
              </div>
            </div>
          </div>

          {/* Booking Time */}
          <div className="pb-6 border-b border-slate-700">
            <h3 className="text-2xl font-black text-white mb-4">📅 Scheduled Time</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg p-4">
                <p className="text-gray-400 text-sm font-bold">Date</p>
                <p className="text-primary font-black text-xl">{bookingData.date || new Date().toLocaleDateString()}</p>
              </div>
              <div className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg p-4">
                <p className="text-gray-400 text-sm font-bold">Time</p>
                <p className="text-primary font-black text-xl">{bookingData.time || '10:00 AM'}</p>
              </div>
            </div>
          </div>

          {/* Price Summary */}
          <div>
            <h3 className="text-2xl font-black text-white mb-4">💰 Amount & Payment</h3>
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center">
                <p className="text-white font-bold">Total Amount</p>
                <p className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent font-black text-2xl">
                  ₹{Number.parseFloat(bookingData.totalPrice).toFixed(2)}
                </p>
              </div>
              <p className="text-green-300 font-bold text-sm">
                💳 {bookingData.paymentMethod === 'pay_later' ? 'Payment: Pay Later (After Service)' : 'Payment: Completed Online'}
              </p>
            </div>
          </div>
        </div>

        {/* Important Information */}
        <div className="bg-gradient-to-br from-yellow-900/20 to-orange-900/20 rounded-3xl border-2 border-yellow-500/30 p-6 mb-8">
          <h3 className="text-xl font-black text-yellow-300 mb-4">⚠️ Important Information</h3>
          <ul className="space-y-2 text-yellow-200 font-bold text-sm">
            <li>✓ Professional will arrive within 30 minutes of scheduled time</li>
            <li>✓ Please be available at the scheduled time</li>
            <li>✓ Have your address accessible</li>
            <li>✓ Free cancellation until 2 hours before scheduled time</li>
            <li>✓ A confirmation SMS has been sent to your mobile</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Button
            onClick={handleTrackWorker}
            className="py-4 bg-gradient-to-r from-primary to-accent text-white font-black rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all text-lg"
          >
            📍 Track Professional {countdown > 0 && `(${countdown}s)`}
          </Button>
          <Button
            onClick={() => navigate('/home')}
            className="py-4 bg-slate-700 hover:bg-slate-600 text-white font-black rounded-xl transition-all text-lg border-2 border-slate-600"
          >
            🏠 Back to Home
          </Button>
        </div>

        {/* Support */}
        <div className="text-center bg-gradient-to-br from-blue-900/20 to-cyan-900/20 rounded-3xl border-2 border-blue-500/30 p-6">
          <p className="text-gray-300 font-bold mb-3">Need help? Our support team is ready to assist!</p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Button 
              onClick={() => navigate('/chat-support')}
              className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-accent transition"
            >
              💬 Chat Support
            </Button>
            <Button className="px-6 py-2 bg-slate-700 text-white font-bold rounded-lg hover:bg-slate-600 transition">
              📞 Call Support
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
