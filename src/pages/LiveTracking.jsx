import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';

export default function LiveTracking() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [statusIndex, setStatusIndex] = useState(0);
  const [eta, setEta] = useState(45);
  const [workerLocation, setWorkerLocation] = useState({ lat: 28.6100, lng: 77.2100 });

  const statuses = ['Confirmed', 'Assigned', 'En Route', 'Arrived', 'In Progress', 'Completed'];
  const statusEmojis = ['✓', '👤', '🚗', '📍', '🔧', '✅'];

  useEffect(() => {
    console.log('🔍 LiveTracking: bookingId =', bookingId);
    
    // Load booking from localStorage
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    console.log('📊 All bookings in localStorage:', bookings);
    
    const foundBooking = bookings.find(b => b.id === bookingId);
    console.log('✅ Found booking:', foundBooking);
    
    if (!foundBooking) {
      console.error('❌ Booking not found for ID:', bookingId);
      alert('Booking not found! ID: ' + bookingId);
      setTimeout(() => navigate('/booking-flow'), 2000);
      return;
    }

    setBooking(foundBooking);
    
    // Simulate status progression and worker movement
    const statusInterval = setInterval(() => {
      setStatusIndex(prev => {
        const newIndex = prev < statuses.length - 1 ? prev + 1 : prev;
        console.log('📈 Status updated to:', statuses[newIndex]);
        return newIndex;
      });
    }, 8000); // Progress every 8 seconds

    const etaInterval = setInterval(() => {
      setEta(prev => (prev > 0 ? prev - 1 : 0));
    }, 60000); // Decrease ETA every minute

    const locationInterval = setInterval(() => {
      setWorkerLocation(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.005,
        lng: prev.lng + (Math.random() - 0.5) * 0.005
      }));
    }, 2000); // Move every 2 seconds

    return () => {
      clearInterval(statusInterval);
      clearInterval(etaInterval);
      clearInterval(locationInterval);
    };
  }, [bookingId, navigate]);

  if (!booking) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center bg-slate-950">
          <div className="text-2xl text-gray-400">Loading...</div>
        </div>
      </MainLayout>
    );
  }

  const currentStatus = statuses[statusIndex];

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black">
        {/* Background Effects */}
        <div className="fixed inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse"></div>
          <div className="absolute bottom-32 right-10 w-72 h-72 bg-accent/30 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 py-12">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => navigate(-1)}
              className="text-primary hover:text-accent font-bold text-lg mb-4"
            >
              ← Back
            </button>
            <h1 className="text-5xl font-black text-white">Live Tracking</h1>
            <p className="text-xl text-gray-400 mt-2">Booking ID: <span className="font-bold text-primary">{bookingId}</span></p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Tracking */}
            <div className="lg:col-span-2 space-y-6">
              {/* Service Info */}
              <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Service Information</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-gray-400 text-sm">Service</p>
                    <p className="text-2xl font-bold text-white">{booking.serviceType}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Date & Time</p>
                    <p className="text-2xl font-bold text-white">{booking.date} @ {booking.time}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-lg text-white">{booking.address}</p>
                  </div>
                </div>
              </div>

              {/* Status Timeline */}
              <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Booking Status</h2>
                <div className="space-y-4">
                  {statuses.map((status, index) => (
                    <div key={status} className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold transition-all ${
                        index <= statusIndex
                          ? 'bg-gradient-to-r from-primary to-accent text-white scale-110'
                          : 'bg-white/10 text-gray-500'
                      }`}>
                        {statusEmojis[index]}
                      </div>
                      <div className="flex-1">
                        <p className={`font-bold text-lg ${index <= statusIndex ? 'text-white' : 'text-gray-500'}`}>
                          {status}
                        </p>
                        {index === statusIndex && (
                          <p className="text-sm text-accent">Current Status</p>
                        )}
                      </div>
                      {index < statusIndex && (
                        <div className="text-sm text-green-400 font-bold">Completed</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Map Animation */}
              <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-8 overflow-hidden">
                <h2 className="text-2xl font-bold text-white mb-6">Live Location</h2>
                <div className="relative w-full h-80 bg-slate-900/50 rounded-2xl border border-white/20 overflow-hidden">
                  {/* Animated Grid */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full grid grid-cols-12 grid-rows-8">
                      {Array(96).fill(0).map((_, i) => (
                        <div key={i} className="border border-white/20"></div>
                      ))}
                    </div>
                  </div>

                  {/* Customer Location */}
                  <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                    <div className="relative w-12 h-12">
                      <div className="absolute inset-0 bg-accent/30 rounded-full animate-pulse"></div>
                      <div className="absolute inset-1 bg-accent text-white flex items-center justify-center rounded-full text-lg font-bold">
                        📍
                      </div>
                    </div>
                  </div>

                  {/* Worker Location (moving) */}
                  <div 
                    className="absolute z-10 transition-all duration-500"
                    style={{
                      left: `${((workerLocation.lng - 77.2000) / 0.02) * 100}%`,
                      top: `${((workerLocation.lat - 28.6000) / 0.02) * 100}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/30 rounded-full animate-pulse w-16 h-16"></div>
                      <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent text-white flex items-center justify-center rounded-full text-xl font-bold shadow-lg shadow-primary/50">
                        🚗
                      </div>
                    </div>
                  </div>

                  {/* Distance Line */}
                  <svg className="absolute inset-0 w-full h-full" style={{stroke: 'url(#gradientLine)', strokeWidth: '2', fill: 'none'}}>
                    <defs>
                      <linearGradient id="gradientLine" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B35" />
                        <stop offset="100%" stopColor="#F77F00" />
                      </linearGradient>
                    </defs>
                    <line 
                      x1="50%"
                      y1="33.33%"
                      x2={`${((workerLocation.lng - 77.2000) / 0.02) * 100}%`}
                      y2={`${((workerLocation.lat - 28.6000) / 0.02) * 100}%`}
                    />
                  </svg>

                  {/* Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent p-4 text-white">
                    <p className="text-sm text-gray-300">Distance to customer: ~{(Math.random() * 5 + 1).toFixed(1)} km</p>
                    <p className="text-sm text-gray-300">Speed: {Math.floor(Math.random() * 40 + 20)} km/h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* ETA Card */}
              <div className="backdrop-blur-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/5 border border-primary/50 rounded-3xl p-8 text-center">
                <p className="text-gray-300 text-sm mb-2">Estimated Time</p>
                <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
                  {eta}
                </div>
                <p className="text-gray-300">Minutes</p>
              </div>

              {/* Worker Info */}
              {booking.worker && (
                <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-8">
                  <h3 className="text-lg font-bold text-white mb-4">Assigned Worker</h3>
                  <div className="text-center">
                    <div className="text-6xl mb-3">{booking.worker.image}</div>
                    <h4 className="text-xl font-bold text-white">{booking.worker.name}</h4>
                    <div className="flex items-center justify-center gap-1 mt-2 text-yellow-400">
                      {'⭐'.repeat(Math.floor(booking.worker.rating))}
                      <span className="text-gray-400 ml-1">{booking.worker.rating} ({booking.worker.reviews})</span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <button className="w-full bg-gradient-to-r from-primary to-accent text-white font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all">
                      📞 Call Worker
                    </button>
                    <button className="w-full bg-white/10 border border-white/30 text-white font-bold py-3 rounded-xl hover:bg-white/20 transition-all">
                      💬 Message
                    </button>
                  </div>
                </div>
              )}

              {/* Payment Status */}
              <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-8">
                <h3 className="text-lg font-bold text-white mb-4">Booking Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-300">
                    <span>Service Charge</span>
                    <span className="text-white font-bold">₹{booking.price}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Tax</span>
                    <span className="text-white font-bold">₹{Math.floor(booking.price * 0.18)}</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 flex justify-between">
                    <span className="text-white font-bold">Total</span>
                    <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                      ₹{booking.price + Math.floor(booking.price * 0.18)}
                    </span>
                  </div>
                  <div className="mt-4 p-3 bg-green-500/20 border border-green-500/50 rounded-lg text-green-300 text-xs text-center font-bold">
                    ✓ Payment Received
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/booking-history')}
                  className="w-full py-3 bg-white/10 border border-white/30 text-white font-bold rounded-xl hover:bg-white/20 transition-all"
                >
                  📋 View History
                </button>
                <button
                  onClick={() => navigate('/')}
                  className="w-full py-3 bg-white/10 border border-white/30 text-white font-bold rounded-xl hover:bg-white/20 transition-all"
                >
                  🏠 Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
