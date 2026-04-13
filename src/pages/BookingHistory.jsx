import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';

export default function BookingHistory() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('All');
  const [searchId, setSearchId] = useState('');

  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    setBookings(savedBookings);
  }, []);

  const statuses = ['Confirmed', 'Assigned', 'En Route', 'Arrived', 'In Progress', 'Completed'];
  const statusColors = {
    'Confirmed': 'bg-blue-500/20 border-blue-500/50 text-blue-300',
    'Assigned': 'bg-purple-500/20 border-purple-500/50 text-purple-300',
    'En Route': 'bg-orange-500/20 border-orange-500/50 text-orange-300',
    'Arrived': 'bg-yellow-500/20 border-yellow-500/50 text-yellow-300',
    'In Progress': 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300',
    'Completed': 'bg-green-500/20 border-green-500/50 text-green-300'
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesFilter = filter === 'All' || booking.status === filter;
    const matchesSearch = booking.id.includes(searchId.toUpperCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusIcon = (status) => {
    const icons = {
      'Confirmed': '✓',
      'Assigned': '👤',
      'En Route': '🚗',
      'Arrived': '📍',
      'In Progress': '🔧',
      'Completed': '✅'
    };
    return icons[status] || '•';
  };

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black">
        {/* Background Effects */}
        <div className="fixed inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse"></div>
          <div className="absolute bottom-32 right-10 w-72 h-72 bg-accent/30 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 py-12">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => navigate(-1)}
              className="text-primary hover:text-accent font-bold text-lg mb-4"
            >
              ← Back
            </button>
            <h1 className="text-5xl font-black text-white">Booking History</h1>
            <p className="text-xl text-gray-400 mt-2">View all your bookings</p>
          </div>

          {/* Search & Filter */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div>
              <input
                type="text"
                placeholder="Search by Booking ID..."
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="w-full px-4 py-3 bg-slate-800/30 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-primary/50"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['All', ...statuses].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-lg font-bold whitespace-nowrap transition-all ${
                    filter === status
                      ? 'bg-gradient-to-r from-primary to-accent text-white'
                      : 'bg-white/10 border border-white/20 text-gray-300 hover:border-white/30'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Bookings List */}
          {filteredBookings.length === 0 ? (
            <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-16 text-center">
              <div className="text-6xl mb-4">📦</div>
              <h2 className="text-2xl font-bold text-white mb-2">No Bookings Found</h2>
              <p className="text-gray-400 mb-6">Start by booking a service!</p>
              <button
                onClick={() => navigate('/booking-flow')}
                className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all"
              >
                Book a Service
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((booking, index) => (
                <div
                  key={booking.id}
                  className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-6 hover:border-primary/50 transition-all cursor-pointer hover:scale-102 transform"
                  onClick={() => navigate(`/tracking/${booking.id}`)}
                  style={{animationDelay: `${index * 50}ms`}}
                >
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                    {/* Booking ID */}
                    <div>
                      <p className="text-xs text-gray-400 mb-1">BOOKING ID</p>
                      <p className="font-bold text-white group-hover:text-primary">{booking.id}</p>
                    </div>

                    {/* Service */}
                    <div>
                      <p className="text-xs text-gray-400 mb-1">SERVICE</p>
                      <p className="font-bold text-white">{booking.serviceType}</p>
                    </div>

                    {/* Date & Time */}
                    <div>
                      <p className="text-xs text-gray-400 mb-1">DATE & TIME</p>
                      <p className="font-bold text-white">{booking.date}</p>
                      <p className="text-sm text-gray-400">{booking.time}</p>
                    </div>

                    {/* Status */}
                    <div>
                      <p className="text-xs text-gray-400 mb-1">STATUS</p>
                      <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg border text-xs font-bold ${statusColors[booking.status]}`}>
                        <span>{getStatusIcon(booking.status)}</span>
                        {booking.status}
                      </div>
                    </div>

                    {/* Amount */}
                    <div className="text-right">
                      <p className="text-xs text-gray-400 mb-1">AMOUNT</p>
                      <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                        ₹{booking.price + Math.floor(booking.price * 0.18)}
                      </p>
                      <p className="text-xs text-green-400 font-bold">✓ Paid</p>
                    </div>
                  </div>

                  {/* Expanded Details (hover) */}
                  <div className="mt-4 pt-4 border-t border-white/10 hidden md:grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-400">📍 Location</p>
                      <p className="text-white truncate">{booking.address}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">👤 Customer</p>
                      <p className="text-white">{booking.name}</p>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/tracking/${booking.id}`);
                      }}
                      className="flex-1 py-2 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all"
                    >
                      View Tracking →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick Actions */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/booking-flow')}
              className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-6 text-center hover:border-primary/50 transition-all hover:scale-105 transform"
            >
              <div className="text-4xl mb-3">✨</div>
              <h3 className="font-bold text-white text-lg">New Booking</h3>
              <p className="text-sm text-gray-400">Book a new service</p>
            </button>

            <button
              onClick={() => navigate('/')}
              className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-6 text-center hover:border-primary/50 transition-all hover:scale-105 transform"
            >
              <div className="text-4xl mb-3">🏠</div>
              <h3 className="font-bold text-white text-lg">Home</h3>
              <p className="text-sm text-gray-400">Go back to home</p>
            </button>

            <button
              onClick={() => navigate('/worker-profile')}
              className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-6 text-center hover:border-primary/50 transition-all hover:scale-105 transform"
            >
              <div className="text-4xl mb-3">👷</div>
              <h3 className="font-bold text-white text-lg">Worker Profiles</h3>
              <p className="text-sm text-gray-400">See available workers</p>
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
