import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';

export default function Payment() {
  const navigate = useNavigate();
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Load booking from URL params on mount
  useEffect(() => {
    console.log('Payment.jsx mounted with bookingId:', bookingId);
    
    if (!bookingId) {
      setError('Booking ID not found. Please book a service first.');
      setLoading(false);
      return;
    }

    try {
      const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
      console.log('All bookings in localStorage:', bookings);
      
      const foundBooking = bookings.find(b => b.bookingId === bookingId);
      console.log('Found booking:', foundBooking);
      
      if (!foundBooking) {
        setError(`Booking ${bookingId} not found. Please create a booking first.`);
        setLoading(false);
        return;
      }

      setBooking(foundBooking);
      setLoading(false);
    } catch (err) {
      console.error('Error loading booking:', err);
      setError('Error loading booking details');
      setLoading(false);
    }
  }, [bookingId]);

  const handlePayment = async () => {
    if (!booking) {
      alert('Booking details not loaded');
      return;
    }

    setProcessing(true);
    console.log('Processing payment for booking:', booking.bookingId);

    // Simulate payment processing
    setTimeout(() => {
      try {
        // Update booking status
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        const updatedBookings = bookings.map(b => {
          if (b.bookingId === booking.bookingId) {
            return {
              ...b,
              paymentStatus: 'Paid',
              status: 'Confirmed',
              paymentMethod: paymentMethod,
              paidAt: new Date().toISOString()
            };
          }
          return b;
        });

        localStorage.setItem('bookings', JSON.stringify(updatedBookings));
        console.log('Payment successful. Updated bookings:', updatedBookings);

        // Update local state
        setBooking(prev => ({
          ...prev,
          paymentStatus: 'Paid',
          status: 'Confirmed'
        }));

        setProcessing(false);
        
        // Redirect to tracking after 2 seconds
        setTimeout(() => {
          navigate(`/tracking/${booking.bookingId}`);
        }, 2000);
      } catch (err) {
        console.error('Error updating booking:', err);
        setError('Payment failed. Please try again.');
        setProcessing(false);
      }
    }, 2000);
  };

  // Calculate amounts
  const serviceAmount = booking?.price || 0;
  const taxAmount = Math.round(serviceAmount * 0.18);
  const totalAmount = serviceAmount + taxAmount;

  return (
    <MainLayout>
      <div className="min-h-screen bg-slate-900 pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <h1 className="text-4xl font-bold text-white mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            💳 Confirm Payment
          </h1>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500 text-red-200 rounded-lg">
              {error}
              <button
                onClick={() => navigate('/booking-flow')}
                className="ml-4 px-4 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm"
              >
                Create New Booking
              </button>
            </div>
          )}

          {/* Loading State */}
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin text-5xl">⏳</div>
              <p className="text-slate-300 mt-4">Loading booking details...</p>
            </div>
          ) : booking ? (
            <div className="grid grid-cols-3 gap-8">
              {/* Main Payment Section (2 columns) */}
              <div className="col-span-2 space-y-8">
                {/* Order Summary */}
                <div className="bg-slate-800 rounded-lg p-8 border border-slate-700">
                  <h2 className="text-2xl font-bold text-white mb-6">📦 Order Summary</h2>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-slate-700">
                      <div>
                        <p className="text-white font-semibold">{booking.service}</p>
                        <p className="text-slate-400 text-sm">Booking ID: {booking.bookingId}</p>
                      </div>
                      <span className="text-2xl font-bold text-primary">₹{booking.price}</span>
                    </div>

                    <div className="space-y-2 text-slate-300 text-sm">
                      <div className="flex justify-between">
                        <span>📅 Date: {booking.date}</span>
                        <span>⏰ Time: {booking.time}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>📍 Location: {booking.address.substring(0, 40)}...</span>
                      </div>
                      <div className="flex justify-between">
                        <span>👤 Customer: {booking.name}</span>
                        <span>📞 {booking.phone}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-700 space-y-2">
                      <div className="flex justify-between text-slate-300">
                        <span>Service Charge</span>
                        <span>₹{serviceAmount}</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Tax (18%)</span>
                        <span>₹{taxAmount}</span>
                      </div>
                      <div className="flex justify-between text-xl font-bold text-white border-t border-slate-700 pt-4">
                        <span>Total Amount</span>
                        <span className="text-primary">₹{totalAmount}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Method Selection */}
                <div className="bg-slate-800 rounded-lg p-8 border border-slate-700">
                  <h2 className="text-2xl font-bold text-white mb-6">🔐 Select Payment Method</h2>
                  <div className="space-y-3">
                    {/* UPI */}
                    <button
                      onClick={() => setPaymentMethod('upi')}
                      className={`w-full p-4 rounded-lg border-2 transition text-left ${
                        paymentMethod === 'upi'
                          ? 'bg-primary/20 border-primary'
                          : 'bg-slate-700 border-slate-600 hover:border-primary'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'upi'}
                          onChange={() => setPaymentMethod('upi')}
                          className="w-4 h-4"
                        />
                        <span className="text-xl">📱</span>
                        <span className="text-white font-bold">UPI Payment (Recommended)</span>
                      </div>
                    </button>

                    {/* Card */}
                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={`w-full p-4 rounded-lg border-2 transition text-left ${
                        paymentMethod === 'card'
                          ? 'bg-primary/20 border-primary'
                          : 'bg-slate-700 border-slate-600 hover:border-primary'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'card'}
                          onChange={() => setPaymentMethod('card')}
                          className="w-4 h-4"
                        />
                        <span className="text-xl">💳</span>
                        <span className="text-white font-bold">Credit/Debit Card</span>
                      </div>
                    </button>

                    {/* Wallet */}
                    <button
                      onClick={() => setPaymentMethod('wallet')}
                      className={`w-full p-4 rounded-lg border-2 transition text-left ${
                        paymentMethod === 'wallet'
                          ? 'bg-primary/20 border-primary'
                          : 'bg-slate-700 border-slate-600 hover:border-primary'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'wallet'}
                          onChange={() => setPaymentMethod('wallet')}
                          className="w-4 h-4"
                        />
                        <span className="text-xl">🎁</span>
                        <span className="text-white font-bold">Wallet</span>
                        <span className="ml-auto text-green-400 text-sm">Balance: ₹2,450</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Pay Now Button */}
                <button
                  onClick={handlePayment}
                  disabled={processing}
                  className="w-full py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 disabled:opacity-50 text-white font-bold text-lg rounded-lg transition disabled:cursor-not-allowed"
                >
                  {processing ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="animate-spin">⏳</span>
                      Processing Payment...
                    </span>
                  ) : (
                    `✅ Pay ₹${totalAmount}`
                  )}
                </button>

                {processing && (
                  <div className="text-center">
                    <p className="text-slate-300 text-sm">Redirecting to tracking...</p>
                  </div>
                )}
              </div>

              {/* Right Sidebar */}
              <div className="space-y-6">
                {/* Security Info */}
                <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <span>🔒</span> Secure Payment
                  </h3>
                  <ul className="space-y-2 text-slate-300 text-sm">
                    <li>✓ SSL Encrypted</li>
                    <li>✓ PCI Compliant</li>
                    <li>✓ Safe & Secure</li>
                    <li>✓ No Hidden Charges</li>
                  </ul>
                </div>

                {/* Info Card */}
                <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <span>ℹ️</span> Important
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Payment is in demo mode. Use any valid UPI ID or card to proceed. Your booking will be confirmed immediately.
                  </p>
                </div>

                {/* Benefits */}
                <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg p-6 border border-primary/50">
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <span>🎉</span> Benefits
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li className="text-slate-200">🎁 Get cashback on next booking</li>
                    <li className="text-slate-200">⭐ Earn loyalty points</li>
                    <li className="text-slate-200">📱 Instant confirmation</li>
                  </ul>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </MainLayout>
  );
}
