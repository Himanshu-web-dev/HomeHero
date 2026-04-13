import { MainLayout } from '../layouts/MainLayout';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function WorkerDashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('requests');
  const [requests, setRequests] = useState([]);
  const [activeJobs, setActiveJobs] = useState([]);
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: true,
    locationSharing: true,
    twoFactor: false,
  });
  const [withdrawalAmount, setWithdrawalAmount] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const userProfile = localStorage.getItem('userProfile');
    if (userProfile) {
      setProfile(JSON.parse(userProfile));
      initializeData();
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const initializeData = () => {
    setRequests([
      {
        id: 1,
        customer: 'Rajesh Kumar',
        service: 'Socket Repair',
        address: 'Sector 45, New Delhi',
        date: '2026-04-15',
        time: '2:00 PM - 3:00 PM',
        amount: '₹250',
        status: 'pending',
        customerPhone: '+91 9876543210',
        rating: 4.8,
        reviews: 24,
      },
      {
        id: 2,
        customer: 'Priya Singh',
        service: 'Light Installation',
        address: 'Sector 12, New Delhi',
        date: '2026-04-14',
        time: '4:00 PM - 5:30 PM',
        amount: '₹350',
        status: 'pending',
        customerPhone: '+91 9876543211',
        rating: 4.5,
        reviews: 12,
      },
    ]);
    setActiveJobs([
      {
        id: 3,
        customer: 'Amit Verma',
        service: 'Wiring Installation',
        address: 'Sector 56, New Delhi',
        date: '2026-04-12',
        time: '10:00 AM - 1:00 PM',
        amount: '₹600',
        status: 'in-progress',
        progress: 60,
        rating: 4.9,
        reviews: 45,
      },
    ]);
  };

  const handleAcceptRequest = (id) => {
    const request = requests.find(r => r.id === id);
    if (request) {
      setActiveJobs([...activeJobs, { ...request, status: 'in-progress', progress: 0 }]);
      setRequests(requests.filter(r => r.id !== id));
      showSuccess('✅ Request Accepted! You can now communicate with the customer.');
    }
  };

  const handleDeclineRequest = (id) => {
    setRequests(requests.filter(r => r.id !== id));
    showSuccess('❌ Request Declined');
  };

  const handleMarkComplete = (id) => {
    const job = activeJobs.find(j => j.id === id);
    if (job) {
      setActiveJobs(activeJobs.filter(j => j.id !== id));
      showSuccess('✅ Service marked as complete! Payment will be credited shortly.');
    }
  };

  const handleWithdraw = () => {
    if (!withdrawalAmount || Number.isNaN(Number(withdrawalAmount)) || Number.parseInt(withdrawalAmount) <= 0) {
      showSuccess('❌ Please enter a valid amount');
      return;
    }
    if (Number.parseInt(withdrawalAmount) > 8500) {
      showSuccess('❌ Insufficient balance');
      return;
    }
    setWithdrawalAmount('');
    showSuccess(`✅ Withdrawal of ₹${withdrawalAmount} initiated! You'll receive it in 2-3 business days.`);
  };

  const handleSettingChange = (key) => {
    setSettings({
      ...settings,
      [key]: !settings[key],
    });
    showSuccess(`✅ Setting updated`);
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Loading State */}
        {!profile && (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <p className="text-5xl mb-4">🔧</p>
              <p className="text-white text-xl font-black">Loading Dashboard...</p>
              <div className="flex justify-center gap-2 mt-4">
                <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-accent rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        {profile && (
          <>
        {/* Success Message */}
        {successMessage && (
          <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-gradient-to-r from-primary to-accent text-white px-6 py-3 rounded-xl font-black shadow-2xl animate-bounce">
            {successMessage}
          </div>
        )}

        {/* Header with Profile */}
        <div className="bg-gradient-to-r from-slate-800 via-slate-800 to-slate-900 rounded-3xl p-8 border-2 border-primary/40 shadow-2xl">
          <div className="flex items-center justify-between flex-wrap gap-6">
            <div className="flex items-center gap-6">
              <div className="text-7xl bg-gradient-to-br from-primary to-accent p-3 rounded-2xl">🔧</div>
              <div>
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  {profile?.name || 'Professional Worker'}
                </h1>
                <p className="text-gray-300 font-bold mt-1">🟢 Active Today • Professional Electrician</p>
                <p className="text-yellow-400 font-black text-lg mt-2">⭐ 4.8 (12 reviews) • 45+ Completed</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setActiveTab('settings')}
                className="px-6 py-3 bg-slate-700/50 hover:bg-slate-700 text-gray-200 font-black rounded-xl border border-slate-600 transition-all"
              >
                 Edit Profile
              </button>
              <button className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-black rounded-xl hover:shadow-lg transition-all">
                 Statistics
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            <div className="bg-slate-700/50 rounded-2xl p-4 text-center border-2 border-slate-600 hover:border-primary transition-all">
              <p className="text-gray-300 text-xs font-bold uppercase">Pending</p>
              <p className="text-3xl font-black text-primary mt-2">{requests.length}</p>
            </div>
            <div className="bg-slate-700/50 rounded-2xl p-4 text-center border-2 border-slate-600 hover:border-accent transition-all">
              <p className="text-gray-300 text-xs font-bold uppercase">Active</p>
              <p className="text-3xl font-black text-accent mt-2">{activeJobs.length}</p>
            </div>
            <div className="bg-slate-700/50 rounded-2xl p-4 text-center border-2 border-slate-600 hover:border-green-500 transition-all">
              <p className="text-gray-300 text-xs font-bold uppercase">Completed</p>
              <p className="text-3xl font-black text-green-400 mt-2">45</p>
            </div>
            <div className="bg-slate-700/50 rounded-2xl p-4 text-center border-2 border-slate-600 hover:border-yellow-500 transition-all">
              <p className="text-gray-300 text-xs font-bold uppercase">This Month</p>
              <p className="text-2xl font-black text-yellow-400 mt-2">₹8.5K</p>
            </div>
            <div className="bg-slate-700/50 rounded-2xl p-4 text-center border-2 border-slate-600 hover:border-blue-500 transition-all">
              <p className="text-gray-300 text-xs font-bold uppercase">Rating</p>
              <p className="text-2xl font-black text-blue-400 mt-2">4.8⭐</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-3 overflow-x-auto pb-2 border-b-2 border-slate-700">
          {[
            { id: 'requests', label: '📬 New Requests', icon: '📬' },
            { id: 'active', label: '⚙️ Active Jobs', icon: '⚙️' },
            { id: 'history', label: '✅ History', icon: '✅' },
            { id: 'earnings', label: '💰 Earnings', icon: '💰' },
            { id: 'bookings', label: '📖 My Bookings', icon: '📖' },
            { id: 'payment', label: '💳 Payment Methods', icon: '💳' },
            { id: 'settings', label: '⚙️ Settings', icon: '⚙️' },
            { id: 'help', label: '❓ Help & Support', icon: '❓' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 font-bold whitespace-nowrap transition-all border-b-4 ${
                activeTab === tab.id
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent border-primary'
                  : 'text-gray-300 border-transparent hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ============ NEW REQUESTS ============ */}
        {activeTab === 'requests' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              📬 Incoming Service Requests ({requests.length})
            </h2>
            {requests.length === 0 ? (
              <div className="text-center py-12 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-slate-700">
                <p className="text-4xl mb-3">😴</p>
                <p className="text-xl font-bold text-gray-200">No new requests</p>
                <p className="text-gray-400 mt-2">Check back soon for new service requests</p>
              </div>
            ) : (
              requests.map(request => (
                <div key={request.id} className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-primary/30 p-6 hover:border-primary/60 transition-all hover:shadow-xl">
                  <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                    <div>
                      <h3 className="text-2xl font-black text-white">{request.service}</h3>
                      <p className="text-gray-300 font-bold mt-1">👤 {request.customer}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-black text-accent">{request.amount}</p>
                      <p className="text-gray-400 text-sm font-bold">Est. Earning</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6 text-gray-300 mg:text-base text-sm">
                    <p><span className="font-bold">📍</span> {request.address}</p>
                    <p><span className="font-bold">📅</span> {request.date} • {request.time}</p>
                    <p><span className="font-bold">📱</span> {request.customerPhone}</p>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleAcceptRequest(request.id)}
                      className="flex-1 px-6 py-3 bg-green-500/20 hover:bg-green-500/30 text-green-300 font-black rounded-lg transition-all border border-green-500/50 hover:shadow-lg"
                    >
                      ✅ Accept Request
                    </button>
                    <button 
                      onClick={() => handleDeclineRequest(request.id)}
                      className="flex-1 px-6 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-300 font-black rounded-lg transition-all border border-red-500/50 hover:shadow-lg"
                    >
                      ❌ Decline
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ============ ACTIVE JOBS ============ */}
        {activeTab === 'active' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              ⚙️ In Progress ({activeJobs.length})
            </h2>
            {activeJobs.length === 0 ? (
              <div className="text-center py-12 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-slate-700">
                <p className="text-4xl mb-3">😎</p>
                <p className="text-xl font-bold text-gray-200">No active jobs</p>
                <p className="text-gray-400 mt-2">Accept a request to start working</p>
              </div>
            ) : (
              activeJobs.map(job => (
                <div key={job.id} className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-accent/30 p-6 hover:shadow-xl transition-all">
                  <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                    <div>
                      <h3 className="text-2xl font-black text-white">{job.service}</h3>
                      <p className="text-gray-300 font-bold mt-1">👤 for {job.customer}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-black text-green-400">{job.amount}</p>
                      <p className="bg-green-500/20 text-green-300 text-xs font-black px-3 py-1 rounded-full inline-block mt-2">🟢 in-progress</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6 text-gray-300 text-sm md:text-base">
                    <p><span className="font-bold">📍</span> {job.address}</p>
                    <p><span className="font-bold">⏱️</span> {job.date} • {job.time}</p>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6 bg-slate-700/50 rounded-xl p-4">
                    <div className="flex justify-between mb-2">
                      <p className="font-bold text-white">Service Progress</p>
                      <p className="font-black text-accent">{job.progress}% Complete</p>
                    </div>
                    <div className="h-3 bg-slate-700 rounded-full overflow-hidden border border-slate-600">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500" 
                        style={{width: `${job.progress}%`}}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Keep customer updated with progress</p>
                  </div>

                  <div className="flex gap-3 flex-wrap">
                    <button className="flex-1 min-w-[120px] px-4 py-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-black rounded-lg transition-all border border-blue-500/50 hover:shadow-lg">
                      💬 Chat
                    </button>
                    <button className="flex-1 min-w-[120px] px-4 py-3 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 font-black rounded-lg transition-all border border-purple-500/50 hover:shadow-lg">
                      ⏱️ Timer
                    </button>
                    <button 
                      onClick={() => handleMarkComplete(job.id)}
                      className="flex-1 min-w-[120px] px-4 py-3 bg-green-500/20 hover:bg-green-500/30 text-green-300 font-black rounded-lg transition-all border border-green-500/50 hover:shadow-lg"
                    >
                      ✅ Complete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ============ SERVICE HISTORY ============ */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              ✅ Completed Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {completedServices.map(service => (
                <div key={service.id} className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-green-500/30 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-black text-white">{service.service}</h3>
                      <p className="text-gray-300 font-bold mt-1">{service.customer}</p>
                    </div>
                    <p className="text-2xl font-black text-yellow-400">{service.rating}⭐</p>
                  </div>

                  <div className="flex justify-between items-center">
                    <p className="text-2xl font-black text-green-400">{service.amount}</p>
                    <p className="text-gray-400 text-sm font-bold">{service.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============ EARNINGS ============ */}
        {activeTab === 'earnings' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-6">
              💰 Earnings Summary
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-primary/30 p-6 text-center">
                <p className="text-gray-300 text-sm font-bold mb-2">Today</p>
                <p className="text-3xl font-black text-primary">{earnings.today}</p>
              </div>
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-accent/30 p-6 text-center">
                <p className="text-gray-300 text-sm font-bold mb-2">This Week</p>
                <p className="text-3xl font-black text-accent">{earnings.week}</p>
              </div>
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-green-500/30 p-6 text-center">
                <p className="text-gray-300 text-sm font-bold mb-2">This Month</p>
                <p className="text-3xl font-black text-green-400">{earnings.month}</p>
              </div>
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-yellow-500/30 p-6 text-center">
                <p className="text-gray-300 text-sm font-bold mb-2">Total Earned</p>
                <p className="text-3xl font-black text-yellow-400">{earnings.total}</p>
              </div>
            </div>

            {/* Withdrawal Section */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-primary/30 p-6 mt-8">
              <h3 className="text-2xl font-black text-white mb-6">🏦 Withdraw Your Earnings</h3>
              
              <div className="space-y-4">
                <div className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
                  <p className="text-gray-300 text-sm font-bold mb-1">Available Balance</p>
                  <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">₹8,500</p>
                  <p className="text-xs text-gray-400 mt-1">Withdrawals processed within 2-3 business days</p>
                </div>

                <div>
                  <label htmlFor="withdrawal-input" className="block text-sm font-bold text-white mb-2">Withdrawal Amount</label>
                  <input
                    id="withdrawal-input"
                    type="number"
                    value={withdrawalAmount}
                    onChange={(e) => setWithdrawalAmount(e.target.value)}
                    placeholder="Enter amount (Min: ₹100, Max: ₹8,500)"
                    className="w-full bg-slate-700 border-2 border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary placeholder-gray-500 font-bold"
                  />
                </div>

                <button 
                  onClick={handleWithdraw}
                  className="w-full px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-black rounded-lg hover:shadow-lg transition-all"
                >
                  💸 Withdraw Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============ MY BOOKINGS ============ */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              📖 My Bookings
            </h2>
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-slate-700 p-6">
                <div className="space-y-4">
                  <div className="bg-slate-700/50 rounded-lg p-5 border-l-4 border-primary hover:border-primary/50 hover:bg-slate-700 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-gray-300 font-bold">🔧 Electrician Service</p>
                      <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-xs font-black">⏱️ Pending</span>
                    </div>
                    <p className="text-sm text-gray-400">📍 Sector 45, New Delhi</p>
                    <p className="text-sm text-gray-400">📅 2026-04-15 | ₹250</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-5 border-l-4 border-green-500 hover:border-green-500/50 hover:bg-slate-700 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-gray-300 font-bold">🚿 Plumbing Service</p>
                      <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-black">✓ Confirmed</span>
                    </div>
                    <p className="text-sm text-gray-400">📍 Sector 12, New Delhi</p>
                    <p className="text-sm text-gray-400">📅 2026-04-14 | ₹350</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-5 border-l-4 border-blue-500 hover:border-blue-500/50 hover:bg-slate-700 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-gray-300 font-bold">❄️ AC Repair</p>
                      <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-black">✅ Completed</span>
                    </div>
                    <p className="text-sm text-gray-400">📍 Sector 56, New Delhi</p>
                    <p className="text-sm text-gray-400">📅 2026-04-10 | ₹600</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============ PAYMENT METHODS ============ */}
        {activeTab === 'payment' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              💳 Payment Methods
            </h2>
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-green-500/40 p-6 hover:border-green-500/70 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">🏦</span>
                    <div>
                      <p className="font-bold text-white text-lg">ICICI Bank Account</p>
                      <p className="text-sm text-gray-400">Account ending in ••••5678</p>
                    </div>
                  </div>
                  <span className="bg-green-500/20 text-green-300 px-4 py-2 rounded-full text-sm font-black">✓ Active</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-slate-600 p-6 hover:border-slate-500 transition-all opacity-75">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">📱</span>
                    <div>
                      <p className="font-bold text-white text-lg">UPI</p>
                      <p className="text-sm text-gray-400">worker@okhdfcbank</p>
                    </div>
                  </div>
                  <span className="bg-gray-600/30 text-gray-300 px-4 py-2 rounded-full text-sm font-black">Inactive</span>
                </div>
              </div>

              <button className="w-full px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-black rounded-lg hover:shadow-lg transition-all">
                ➕ Add New Payment Method
              </button>
            </div>
          </div>
        )}

        {/* ============ SETTINGS ============ */}
        {activeTab === 'settings' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              ⚙️ Settings & Preferences
            </h2>
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-slate-700 p-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-700 hover:border-primary transition-all">
                    <div>
                      <p className="font-bold text-white">🔔 Notifications</p>
                      <p className="text-sm text-gray-400">Receive job alerts and updates</p>
                    </div>
                    <button 
                      onClick={() => handleSettingChange('notifications')}
                      className={`w-12 h-7 rounded-full transition-all ${settings.notifications ? 'bg-green-500' : 'bg-gray-600'}`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full transition-all ${settings.notifications ? 'ml-6' : 'ml-1'}`}></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between pb-4 border-b border-slate-700 hover:border-primary transition-all">
                    <div>
                      <p className="font-bold text-white">🌙 Dark Mode</p>
                      <p className="text-sm text-gray-400">Currently enabled</p>
                    </div>
                    <button 
                      onClick={() => handleSettingChange('darkMode')}
                      className={`w-12 h-7 rounded-full transition-all ${settings.darkMode ? 'bg-green-500' : 'bg-gray-600'}`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full transition-all ${settings.darkMode ? 'ml-6' : 'ml-1'}`}></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between pb-4 border-b border-slate-700 hover:border-primary transition-all">
                    <div>
                      <p className="font-bold text-white">📍 Location Sharing</p>
                      <p className="text-sm text-gray-400">Share location with customers</p>
                    </div>
                    <button 
                      onClick={() => handleSettingChange('locationSharing')}
                      className={`w-12 h-7 rounded-full transition-all ${settings.locationSharing ? 'bg-green-500' : 'bg-gray-600'}`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full transition-all ${settings.locationSharing ? 'ml-6' : 'ml-1'}`}></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between hover:border-primary transition-all">
                    <div>
                      <p className="font-bold text-white">🔐 Two-Factor Authentication</p>
                      <p className="text-sm text-gray-400">Enhanced security</p>
                    </div>
                    <button 
                      onClick={() => handleSettingChange('twoFactor')}
                      className={`w-12 h-7 rounded-full transition-all ${settings.twoFactor ? 'bg-green-500' : 'bg-gray-600'}`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full transition-all ${settings.twoFactor ? 'ml-6' : 'ml-1'}`}></div>
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-slate-700 p-6">
                <h3 className="text-xl font-black text-white mb-4">👤 Profile Information</h3>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name-input" className="block text-sm font-bold text-white mb-2">Name</label>
                    <input 
                      id="name-input"
                      type="text" 
                      defaultValue={profile?.name}
                      className="w-full bg-slate-700 border-2 border-slate-600 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone-input" className="block text-sm font-bold text-white mb-2">Phone</label>
                    <input 
                      id="phone-input"
                      type="text" 
                      defaultValue={profile?.phone}
                      className="w-full bg-slate-700 border-2 border-slate-600 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
                    />
                  </div>
                  <button className="w-full px-4 py-2 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-lg hover:shadow-lg transition-all">
                    💾 Save Changes
                  </button>
                </div>
              </div>

              <button className="w-full px-6 py-3 bg-slate-800 hover:bg-slate-700 text-red-300 font-black rounded-lg border border-red-500/50 transition-all hover:shadow-lg">
                🗑️ Delete Account
              </button>
            </div>
          </div>
        )}

        {/* ============ HELP & SUPPORT ============ */}
        {activeTab === 'help' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              ❓ Help & Support
            </h2>
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-slate-700 p-6">
                <h3 className="text-xl font-black text-white mb-4">📚 Frequently Asked Questions</h3>
                <div className="space-y-3">
                  <div className="bg-slate-700/50 rounded-lg p-4 cursor-pointer hover:bg-slate-700 hover:border-primary border-2 border-slate-600 transition-all">
                    <p className="font-bold text-gray-200">❓ How do I accept a booking request?</p>
                    <p className="text-sm text-gray-400 mt-2">Click the "Accept Request" button on the request card. You'll then get the customer's details and location.</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-4 cursor-pointer hover:bg-slate-700 hover:border-primary border-2 border-slate-600 transition-all">
                    <p className="font-bold text-gray-200">❓ How do I withdraw my earnings?</p>
                    <p className="text-sm text-gray-400 mt-2">Go to the Earnings tab, enter your withdrawal amount, and click Withdraw. Funds are credited within 2-3 business days.</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-4 cursor-pointer hover:bg-slate-700 hover:border-primary border-2 border-slate-600 transition-all">
                    <p className="font-bold text-gray-200">❓ What happens if I cancel a service?</p>
                    <p className="text-sm text-gray-400 mt-2">Cancellations within 2 hours of service time incur a 10% penalty. After 2 hours, you can cancel freely.</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-primary/30 p-6">
                <h3 className="text-xl font-black text-white mb-4">📞 Get in Touch</h3>
                <div className="space-y-3">
                  <button className="w-full px-4 py-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-bold rounded-lg border border-blue-500/50 transition-all hover:shadow-lg">
                    💬 Chat with Support Team
                  </button>
                  <button className="w-full px-4 py-3 bg-green-500/20 hover:bg-green-500/30 text-green-300 font-bold rounded-lg border border-green-500/50 transition-all hover:shadow-lg">
                    📧 Email Support (support@homehero.in)
                  </button>
                  <button className="w-full px-4 py-3 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 font-bold rounded-lg border border-purple-500/50 transition-all hover:shadow-lg">
                    ☎️ Call Support: +91 1800-123-456
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        </>
        )}
      </div>

      {/* Logout Button - Fixed at Bottom */}
      <div className="fixed bottom-6 right-6">
        <button
          onClick={() => {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userProfile');
            navigate('/login');
          }}
          className="px-6 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-300 font-black rounded-xl border-2 border-red-500/50 transition-all hover:shadow-lg"
        >
          🚪 Logout
        </button>
      </div>
    </MainLayout>
  );
}
