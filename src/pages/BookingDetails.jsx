import { MainLayout } from '../layouts/MainLayout';
import { Button } from '../components/common/Button';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function BookingDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { worker } = location.state || {};

  const [formData, setFormData] = useState({
    address: '',
    latitude: null,
    longitude: null,
    problemDescription: '',
    date: '',
    time: '',
    additionalNotes: ''
  });

  const [locationStatus, setLocationStatus] = useState('idle'); // idle, loading, success, error
  const [locationError, setLocationError] = useState(null);
  const [showCoordinates, setShowCoordinates] = useState(false);

  const [priceEstimate] = useState({
    basePrice: worker?.priceRange ? parseInt(worker.priceRange.split('–')[0].replace('₹', '').trim()) : 200,
    platformFee: 10,
    serviceTax: 18
  });

  const totalPrice = priceEstimate.basePrice + priceEstimate.platformFee + (priceEstimate.basePrice * priceEstimate.serviceTax) / 100;

  // Get user's live location
  useEffect(() => {
    getAutoLocation();
  }, []);

  const getAutoLocation = () => {
    setLocationStatus('loading');
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError('Geolocation not supported by your browser');
      setLocationStatus('error');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setFormData(prev => ({
          ...prev,
          latitude,
          longitude,
          address: `📍 Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`
        }));
        setLocationStatus('success');
        // Optionally fetch address from coordinates (needs API)
        fetchAddressFromCoordinates(latitude, longitude);
      },
      (error) => {
        setLocationError(`Location access denied: ${error.message}`);
        setLocationStatus('error');
      }
    );
  };

  const fetchAddressFromCoordinates = async (lat, lng) => {
    try {
      // Using Open Street Map Nominatim API (free, no key needed)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      const data = await response.json();
      if (data.address) {
        const addressParts = [
          data.address.house_number,
          data.address.road,
          data.address.village || data.address.town || data.address.city,
          data.address.district,
          data.address.state,
          data.address.postcode
        ].filter(Boolean);
        
        setFormData(prev => ({
          ...prev,
          address: addressParts.join(', ')
        }));
      }
    } catch (err) {
      console.log('Could not fetch address from coordinates');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleConfirmBooking = () => {
    if (!formData.address || !formData.problemDescription || !formData.date || !formData.time) {
      alert('Please fill in all required fields');
      return;
    }

    if (!formData.latitude || !formData.longitude) {
      alert('Please enable location to proceed with booking');
      return;
    }

    // Create booking object with live location
    const bookingData = {
      worker,
      ...formData,
      totalPrice,
      status: 'pending_payment',
      bookingId: `BK${Date.now()}`,
      workerCanSeeLocation: {
        latitude: formData.latitude,
        longitude: formData.longitude,
        address: formData.address
      }
    };

    navigate('/payment', {
      state: { bookingData }
    });
  };

  if (!worker) {
    return (
      <MainLayout>
        <div className="max-w-7xl mx-auto text-center py-20">
          <p className="text-white text-xl font-bold">Loading...</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-black mb-2 text-white">
            Booking <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Details</span>
          </h1>
          <p className="text-gray-300 text-lg font-semibold">Complete your booking with {worker.name}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Worker Info Card */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 p-6">
              <div className="flex items-center gap-4">
                <div className="text-6xl">{worker.image}</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-black text-white">{worker.name}</h3>
                  <p className="text-gray-400 font-bold">{worker.experience} experience</p>
                  <p className="text-primary font-bold text-lg">⭐ {worker.rating} ({worker.reviews} reviews)</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 p-8 space-y-6">
              {/* Location Section - LIVE GPS */}
              <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border-2 border-blue-500/30">
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-white font-black text-lg flex items-center gap-2">
                    📍 Live Location <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    {locationStatus === 'loading' && (
                      <span className="text-yellow-400 font-bold animate-pulse">🔄 Getting location...</span>
                    )}
                    {locationStatus === 'success' && (
                      <span className="text-green-400 font-bold">✓ Location found</span>
                    )}
                    {locationStatus === 'error' && (
                      <span className="text-red-400 font-bold">✗ Location error</span>
                    )}
                  </div>
                </div>

                {/* Auto-detect Button */}
                <button
                  onClick={getAutoLocation}
                  disabled={locationStatus === 'loading'}
                  className="w-full mb-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-black py-3 rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {locationStatus === 'loading' ? '🔄 Detecting...' : '📡 Auto-Detect My Location'}
                </button>

                {/* LocationError Message */}
                {locationError && (
                  <div className="bg-red-500/20 border-2 border-red-500 rounded-lg p-3 mb-3">
                    <p className="text-red-200 font-bold text-sm">{locationError}</p>
                  </div>
                )}

                {/* Address Input */}
                <input
                  type="text"
                  placeholder="Or enter your address manually (works all across India)"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full bg-slate-700 border-2 border-slate-600 text-white rounded-xl px-4 py-3 placeholder-gray-500 focus:outline-none focus:border-cyan-500 mb-3"
                />

                {/* Show Coordinates */}
                {formData.latitude && formData.longitude && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowCoordinates(!showCoordinates)}
                      className="text-cyan-400 font-bold text-sm hover:text-cyan-300 underline"
                    >
                      {showCoordinates ? '🗺️ Hide' : '🗺️ Show'} Coordinates
                    </button>
                  </div>
                )}

                {showCoordinates && formData.latitude && (
                  <div className="bg-slate-700/50 rounded-lg p-3 text-sm text-gray-300 font-mono mt-2">
                    <p>📍 Latitude: {formData.latitude.toFixed(6)}</p>
                    <p>📍 Longitude: {formData.longitude.toFixed(6)}</p>
                    <p className="text-xs text-cyan-400 mt-2">✓ Worker will see your exact location</p>
                  </div>
                )}
              </div>

              {/* Problem Description */}
              <div>
                <label className="block text-white font-black text-lg mb-3">
                  🔧 Problem Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="problemDescription"
                  placeholder="Describe the issue you're facing (e.g., leaking tap, broken switch)"
                  value={formData.problemDescription}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full bg-slate-700 border-2 border-slate-600 text-white rounded-xl px-4 py-3 placeholder-gray-500 focus:outline-none focus:border-primary resize-none"
                />
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-black text-lg mb-3">
                    📅 Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-slate-700 border-2 border-slate-600 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-white font-black text-lg mb-3">
                    🕐 Time <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full bg-slate-700 border-2 border-slate-600 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-white font-black text-lg mb-3">
                  📝 Additional Notes (Optional)
                </label>
                <textarea
                  name="additionalNotes"
                  placeholder="Any special instructions or preferences?"
                  value={formData.additionalNotes}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full bg-slate-700 border-2 border-slate-600 text-white rounded-xl px-4 py-3 placeholder-gray-500 focus:outline-none focus:border-primary resize-none"
                />
              </div>
            </div>
          </div>

          {/* Right: Summary */}
          <div className="space-y-6">
            {/* Price Summary */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 p-6 sticky top-6">
              <h3 className="text-2xl font-black text-white mb-6">💰 Price Summary</h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center pb-3 border-b border-slate-700">
                  <p className="text-gray-300 font-bold">Base Price</p>
                  <p className="text-white font-black">₹{priceEstimate.basePrice}</p>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-slate-700">
                  <p className="text-gray-300 font-bold">Platform Fee</p>
                  <p className="text-white font-black">₹{priceEstimate.platformFee}</p>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-slate-700">
                  <p className="text-gray-300 font-bold">Service Tax (18%)</p>
                  <p className="text-white font-black">₹{(priceEstimate.basePrice * priceEstimate.serviceTax / 100).toFixed(2)}</p>
                </div>
                <div className="flex justify-between items-center pt-3 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg p-3">
                  <p className="text-white font-black text-lg">Total Amount</p>
                  <p className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent font-black text-2xl">₹{Number.parseFloat(totalPrice).toFixed(2)}</p>
                </div>
              </div>

              {/* Details Card */}
              <div className="bg-slate-700/50 rounded-lg p-4 space-y-2 mb-6">
                <p className="text-gray-300 text-sm font-bold">✓ Price estimate only - actual price may vary</p>
                <p className="text-gray-300 text-sm font-bold">✓ Payment after service is also available</p>
                <p className="text-gray-300 text-sm font-bold">✓ Free cancellation until 2 hours before</p>
                <p className="text-cyan-300 text-sm font-bold">✓ Worker can see your live location</p>
              </div>

              {/* Confirm Button */}
              <Button
                onClick={handleConfirmBooking}
                className="w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all text-lg"
              >
                ✓ Confirm Booking
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
