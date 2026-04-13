import { MainLayout } from '../layouts/MainLayout';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('personal');
  const [editMode, setEditMode] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipcode: '',
  });

  useEffect(() => {
    const userProfile = localStorage.getItem('userProfile');
    if (userProfile) {
      const userData = JSON.parse(userProfile);
      setProfile(userData);
      setFormData({
        name: userData.name || '',
        email: userData.email || '',
        phone: userData.phone || '',
        address: userData.address || 'New Delhi',
        city: userData.city || 'Delhi',
        zipcode: userData.zipcode || '110001',
      });
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveChanges = () => {
    const updatedProfile = { ...profile, ...formData };
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    setProfile(updatedProfile);
    setEditMode(false);
    showSuccess('✅ Profile updated successfully!');
  };

  const handleCancel = () => {
    setEditMode(false);
    setFormData({
      name: profile?.name || '',
      email: profile?.email || '',
      phone: profile?.phone || '',
      address: profile?.address || 'New Delhi',
      city: profile?.city || 'Delhi',
      zipcode: profile?.zipcode || '110001',
    });
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userProfile');
    navigate('/login');
  };

  if (!profile) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-5xl mb-4">👤</p>
            <p className="text-white text-xl font-black">Loading Profile...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Success Message */}
        {successMessage && (
          <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-gradient-to-r from-primary to-accent text-white px-6 py-3 rounded-xl font-black shadow-2xl animate-bounce">
            {successMessage}
          </div>
        )}

        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
          👤 My Profile
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side - Profile Information */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-8 shadow-xl space-y-6">
              {/* Profile Header */}
              <div className="flex items-center gap-6 pb-6 border-b-2 border-gray-200">
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-5xl shadow-lg">
                  👤
                </div>
                <div>
                  <h2 className="text-3xl font-black text-gray-800">{profile?.name || 'User'}</h2>
                  <p className="text-gray-600 font-bold">{profile?.email || 'user@example.com'}</p>
                  <p className="text-sm text-gray-500 mt-2">Member since 2024</p>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="flex gap-2 border-b-2 border-gray-200">
                <button
                  onClick={() => setActiveTab('personal')}
                  className={`px-6 py-3 font-black transition-all border-b-4 ${
                    activeTab === 'personal'
                      ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent border-primary'
                      : 'text-gray-600 border-transparent hover:text-gray-800'
                  }`}
                >
                  📋 Personal Info
                </button>
                <button
                  onClick={() => setActiveTab('security')}
                  className={`px-6 py-3 font-black transition-all border-b-4 ${
                    activeTab === 'security'
                      ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent border-primary'
                      : 'text-gray-600 border-transparent hover:text-gray-800'
                  }`}
                >
                  🔐 Security
                </button>
              </div>

              {/* Personal Information Tab */}
              {activeTab === 'personal' && (
                <div className="space-y-6">
                  {editMode ? (
                    <>
                      {/* Edit Mode */}
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="name-input" className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                          <input
                            id="name-input"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 border-2 border-gray-300 text-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                          />
                        </div>
                        <div>
                          <label htmlFor="email-input" className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                          <input
                            id="email-input"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 border-2 border-gray-300 text-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone-input" className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                          <input
                            id="phone-input"
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 border-2 border-gray-300 text-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                          />
                        </div>
                        <div>
                          <label htmlFor="address-input" className="block text-sm font-bold text-gray-700 mb-2">Address</label>
                          <input
                            id="address-input"
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            className="w-full bg-gray-50 border-2 border-gray-300 text-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="city-input" className="block text-sm font-bold text-gray-700 mb-2">City</label>
                            <input
                              id="city-input"
                              type="text"
                              name="city"
                              value={formData.city}
                              onChange={handleInputChange}
                              className="w-full bg-gray-50 border-2 border-gray-300 text-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                            />
                          </div>
                          <div>
                            <label htmlFor="zipcode-input" className="block text-sm font-bold text-gray-700 mb-2">Zip Code</label>
                            <input
                              id="zipcode-input"
                              type="text"
                              name="zipcode"
                              value={formData.zipcode}
                              onChange={handleInputChange}
                              className="w-full bg-gray-50 border-2 border-gray-300 text-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={handleSaveChanges}
                          className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-black rounded-lg hover:shadow-lg transition-all"
                        >
                          💾 Save Changes
                        </button>
                        <button
                          onClick={handleCancel}
                          className="flex-1 px-6 py-3 bg-gray-300 hover:bg-gray-400 text-gray-800 font-black rounded-lg transition-all"
                        >
                          ✕ Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* View Mode */}
                      <div className="space-y-4">
                        <div className="bg-gray-50 rounded-xl p-4">
                          <p className="text-sm font-bold text-gray-600 mb-1">Full Name</p>
                          <p className="text-lg font-black text-gray-800">{formData.name}</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-4">
                          <p className="text-sm font-bold text-gray-600 mb-1">Email Address</p>
                          <p className="text-lg font-black text-gray-800">{formData.email}</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-4">
                          <p className="text-sm font-bold text-gray-600 mb-1">Phone Number</p>
                          <p className="text-lg font-black text-gray-800">{formData.phone}</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-4">
                          <p className="text-sm font-bold text-gray-600 mb-1">Address</p>
                          <p className="text-lg font-black text-gray-800">{formData.address}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-50 rounded-xl p-4">
                            <p className="text-sm font-bold text-gray-600 mb-1">City</p>
                            <p className="text-lg font-black text-gray-800">{formData.city}</p>
                          </div>
                          <div className="bg-gray-50 rounded-xl p-4">
                            <p className="text-sm font-bold text-gray-600 mb-1">Zip Code</p>
                            <p className="text-lg font-black text-gray-800">{formData.zipcode}</p>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => setEditMode(true)}
                        className="w-full px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-black rounded-lg hover:shadow-lg transition-all"
                      >
                        ✏️ Edit Profile
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                    <h3 className="text-xl font-black text-blue-900 mb-4">🔐 Password Security</h3>
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="current-pw" className="block text-sm font-bold text-blue-800 mb-2">Current Password</label>
                        <input
                          id="current-pw"
                          type="password"
                          placeholder="Enter current password"
                          className="w-full bg-white border-2 border-blue-300 text-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label htmlFor="new-pw" className="block text-sm font-bold text-blue-800 mb-2">New Password</label>
                        <input
                          id="new-pw"
                          type="password"
                          placeholder="Enter new password"
                          className="w-full bg-white border-2 border-blue-300 text-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label htmlFor="confirm-pw" className="block text-sm font-bold text-blue-800 mb-2">Confirm Password</label>
                        <input
                          id="confirm-pw"
                          type="password"
                          placeholder="Confirm new password"
                          className="w-full bg-white border-2 border-blue-300 text-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                        />
                      </div>
                    </div>
                  </div>

                  <button className="w-full px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-black rounded-lg hover:shadow-lg transition-all">
                    🔄 Update Password
                  </button>

                  <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-200">
                    <h3 className="text-xl font-black text-purple-900 mb-4">🔐 Two-Factor Authentication</h3>
                    <p className="text-gray-700 font-bold mb-4">Add an extra layer of security to your account</p>
                    <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-black rounded-lg hover:shadow-lg transition-all">
                      ✓ Enable 2FA
                    </button>
                  </div>

                  <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                    <h3 className="text-xl font-black text-red-900 mb-4">🚨 Active Sessions</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between bg-white p-4 rounded-lg border border-red-200">
                        <div>
                          <p className="font-bold text-gray-800">💻 Windows - Chrome</p>
                          <p className="text-sm text-gray-600">Last active: 2 minutes ago</p>
                        </div>
                        <span className="bg-green-500/20 text-green-700 px-3 py-1 rounded-full text-sm font-black">Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Quick Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-6 shadow-xl space-y-4 sticky top-24">
              <h3 className="text-xl font-black text-gray-800 mb-6">Quick Links</h3>

              <button
                onClick={() => alert('📖 View your recent bookings and booking history')}
                className="w-full px-6 py-4 bg-white border-2 border-primary text-primary font-black rounded-xl hover:bg-primary hover:text-white transition-all"
              >
                📖 My Bookings
              </button>

              <button
                onClick={() => alert('💳 Manage your payment methods and billing information')}
                className="w-full px-6 py-4 bg-white border-2 border-primary text-primary font-black rounded-xl hover:bg-primary hover:text-white transition-all"
              >
                💳 Payment Methods
              </button>

              <button
                onClick={() => navigate('/rating')}
                className="w-full px-6 py-4 bg-white border-2 border-primary text-primary font-black rounded-xl hover:bg-primary hover:text-white transition-all"
              >
                ⭐ My Reviews
              </button>

              <button
                onClick={() => alert('🎁 Check out exclusive rewards and offers for you!')}
                className="w-full px-6 py-4 bg-white border-2 border-primary text-primary font-black rounded-xl hover:bg-primary hover:text-white transition-all"
              >
                🎁 Rewards & Offers
              </button>

              <button
                onClick={() => navigate('/chat-support')}
                className="w-full px-6 py-4 bg-white border-2 border-blue-500 text-blue-500 font-black rounded-xl hover:bg-blue-500 hover:text-white transition-all"
              >
                ❓ Help & Support
              </button>

              <button
                onClick={handleLogout}
                className="w-full px-6 py-4 bg-red-500/20 border-2 border-red-500 text-red-500 font-black rounded-xl hover:bg-red-500 hover:text-white transition-all"
              >
                🚪 Logout
              </button>

              {/* Profile Stats */}
              <div className="pt-6 border-t-2 border-gray-200 space-y-3">
                <div className="bg-blue-50 rounded-xl p-4 text-center">
                  <p className="text-sm text-gray-600 font-bold">Total Bookings</p>
                  <p className="text-2xl font-black text-primary">12</p>
                </div>
                <div className="bg-green-50 rounded-xl p-4 text-center">
                  <p className="text-sm text-gray-600 font-bold">Rating</p>
                  <p className="text-2xl font-black text-green-500">4.8⭐</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-4 text-center">
                  <p className="text-sm text-gray-600 font-bold">Money Saved</p>
                  <p className="text-2xl font-black text-purple-500">₹2,450</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
