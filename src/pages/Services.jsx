import { MainLayout } from '../layouts/MainLayout';
import { Button } from '../components/common/Button';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Services() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('electrician');
  const [location, setLocation] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [ratingFilter, setRatingFilter] = useState(0);
  const [distanceFilter, setDistanceFilter] = useState(10);
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [showLocationInput, setShowLocationInput] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  // Get user's live location on load
  useEffect(() => {
    getAutoLocation();
  }, []);

  const getAutoLocation = () => {
    setIsGettingLocation(true);
    if (!navigator.geolocation) {
      setLocation('All India');
      setIsGettingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        // Try to get address from coordinates
        fetchAddressFromCoordinates(latitude, longitude);
        setIsGettingLocation(false);
      },
      (error) => {
        console.log('Location access denied');
        setLocation('All India');
        setIsGettingLocation(false);
      }
    );
  };

  const fetchAddressFromCoordinates = async (lat, lng) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      const data = await response.json();
      if (data.address) {
        const city = data.address.city || data.address.town || data.address.village || 'India';
        const state = data.address.state || '';
        setLocation(`${city}${state ? ', ' + state : ''}`);
      } else {
        setLocation('All India');
      }
    } catch {
      setLocation('All India');
    }
  };

  // Service categories with tab structure
  const serviceCategories = [
    { id: 'electrician', name: 'Electrician', icon: '⚡', priceRange: [150, 600], example: 'Socket repair: ₹150–₹300' },
    { id: 'plumber', name: 'Plumber', icon: '🚿', priceRange: [100, 600], example: 'Pipe leak: ₹300–₹600' },
    { id: 'ac_repair', name: 'AC Repair', icon: '❄️', priceRange: [300, 800], example: 'AC service: ₹400–₹800' },
    { id: 'cleaning', name: 'Cleaning', icon: '🧹', priceRange: [200, 1000], example: 'Full house: ₹500–₹1000' },
  ];

  // Enhanced worker data with all required fields
  const workers = [
    { 
      id: 1, 
      name: 'Rajesh Kumar', 
      category: 'electrician', 
      rating: 4.9, 
      reviews: 245, 
      experience: '8 years',
      priceRange: '₹150–₹300',
      distance: '0.5 km', 
      availability: 'Available',
      isUrgent: true,
      image: '👨‍🔧',
      phone: '+91 9876543210',
      expertise: ['Socket Repair', 'Light Installation', 'Wiring'],
    },
    { 
      id: 2, 
      name: 'Priya Singh', 
      category: 'electrician', 
      rating: 4.8, 
      reviews: 189, 
      experience: '6 years',
      priceRange: '₹150–₹350',
      distance: '1.2 km', 
      availability: 'Available',
      isUrgent: false,
      image: '👩‍🔧',
      phone: '+91 9876543211',
      expertise: ['Socket Repair', 'Appliance Wiring'],
    },
    { 
      id: 3, 
      name: 'Akshay Verma', 
      category: 'electrician', 
      rating: 4.7, 
      reviews: 156, 
      experience: '7 years',
      priceRange: '₹200–₹400',
      distance: '2.1 km', 
      availability: 'Busy',
      isUrgent: false,
      image: '👨‍🔧',
      phone: '+91 9876543212',
      expertise: ['Panel Installation', 'Maintenance'],
    },
    { 
      id: 4, 
      name: 'Arun Patel', 
      category: 'plumber', 
      rating: 4.9, 
      reviews: 312, 
      experience: '9 years',
      priceRange: '₹100–₹400',
      distance: '0.8 km', 
      availability: 'Available',
      isUrgent: true,
      image: '🔧',
      phone: '+91 9876543213',
      expertise: ['Pipe Repair', 'Drain Cleaning', 'Tap Installation'],
    },
    { 
      id: 5, 
      name: 'Suresh Sharma', 
      category: 'plumber', 
      rating: 4.8, 
      reviews: 267, 
      experience: '8 years',
      priceRange: '₹120–₹450',
      distance: '1.5 km', 
      availability: 'Available',
      isUrgent: false,
      image: '🔧',
      phone: '+91 9876543214',
      expertise: ['Water Heater', 'Pipe Installation'],
    },
    { 
      id: 6, 
      name: 'Rajiv Singh', 
      category: 'plumber', 
      rating: 4.6, 
      reviews: 198, 
      experience: '5 years',
      priceRange: '₹100–₹350',
      distance: '2.3 km', 
      availability: 'Busy',
      isUrgent: false,
      image: '🔧',
      phone: '+91 9876543215',
      expertise: ['Maintenance', 'Leak Detection'],
    },
    { 
      id: 7, 
      name: 'Vikram Kumar', 
      category: 'ac_repair', 
      rating: 4.9, 
      reviews: 223, 
      experience: '10 years',
      priceRange: '₹300–₹700',
      distance: '0.3 km', 
      availability: 'Available',
      isUrgent: true,
      image: '❄️',
      phone: '+91 9876543216',
      expertise: ['AC Service', 'Refilling', 'Installation'],
    },
    { 
      id: 8, 
      name: 'Neha Gupta', 
      category: 'ac_repair', 
      rating: 4.7, 
      reviews: 145, 
      experience: '6 years',
      priceRange: '₹350–₹750',
      distance: '1.8 km', 
      availability: 'Available',
      isUrgent: false,
      image: '❄️',
      phone: '+91 9876543217',
      expertise: ['Maintenance', 'Emergency Repair'],
    },
    { 
      id: 9, 
      name: 'Mohit Sharma', 
      category: 'cleaning', 
      rating: 4.8, 
      reviews: 289, 
      experience: '7 years',
      priceRange: '₹200–₹800',
      distance: '1.2 km', 
      availability: 'Available',
      isUrgent: false,
      image: '🧹',
      phone: '+91 9876543218',
      expertise: ['House Cleaning', 'Office Cleaning', 'Deep Clean'],
    },
    { 
      id: 10, 
      name: 'Divya Patel', 
      category: 'cleaning', 
      rating: 4.9, 
      reviews: 356, 
      experience: '8 years',
      priceRange: '₹300–₹1000',
      distance: '2.0 km', 
      availability: 'Available',
      isUrgent: true,
      image: '🧹',
      phone: '+91 9876543219',
      expertise: ['Eco-friendly Cleaning', 'Premium Service'],
    },
  ];

  // Filter workers based on all criteria
  const filteredWorkers = workers.filter(worker => {
    const categoryMatch = worker.category === selectedCategory;
    const searchMatch = worker.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                       worker.expertise.some(e => e.toLowerCase().includes(searchQuery.toLowerCase()));
    const ratingMatch = worker.rating >= ratingFilter;
    const distanceMatch = Number.parseFloat(worker.distance) <= distanceFilter;
    const availabilityMatch = availabilityFilter === 'all' || worker.availability === availabilityFilter;
    
    return categoryMatch && searchMatch && ratingMatch && distanceMatch && availabilityMatch;
  });

  // Sort workers
  const sortedWorkers = [...filteredWorkers].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'distance') return Number.parseFloat(a.distance) - Number.parseFloat(b.distance);
    if (sortBy === 'popular') return b.reviews - a.reviews;
    return 0;
  });

  // Get current price range for selected category
  const currentCategory = serviceCategories.find(c => c.id === selectedCategory);
  const categoryPriceExample = currentCategory?.example || 'Price varies';

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* ============ TOP SECTION: HEADER + SEARCH + LOCATION + FILTER ============ */}
        <div className="bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 rounded-3xl p-6 border-2 border-primary/40 shadow-xl">
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4">🎯 Find Best Workers</h1>
          
          {/* Search Bar */}
          <div className="flex gap-3 mb-4 flex-wrap">
            <div className="flex-1 min-w-[250px] bg-slate-800 rounded-full px-6 py-3 flex items-center gap-3 shadow-md border-2 border-slate-700 hover:border-primary transition-all">
              <span className="text-2xl">🔍</span>
              <input 
                type="text" 
                placeholder="Search skills, name..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 outline-none font-semibold text-white placeholder-gray-500 bg-transparent" 
              />
            </div>

            {/* Location Button */}
            <div className="relative">
              <button 
                onClick={() => setShowLocationInput(!showLocationInput)}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-full px-6 py-3 flex items-center gap-2 shadow-md border-2 border-blue-400 transition-all font-bold"
              >
                <span className="text-2xl">{isGettingLocation ? '🔄' : '📍'}</span>
                <span className="hidden sm:inline text-sm">{isGettingLocation ? 'Detecting...' : location || 'Select Location'}</span>
                <span className="hidden sm:inline text-white">▼</span>
              </button>

              {/* Location Dropdown */}
              {showLocationInput && (
                <div className="absolute top-full mt-2 bg-slate-800 rounded-2xl shadow-xl border-2 border-primary/30 p-4 z-50 min-w-[300px]">
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        getAutoLocation();
                        setShowLocationInput(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-700 rounded-lg font-bold text-gray-200"
                    >
                      📡 Auto-Detect My Location
                    </button>
                    
                    <input
                      type="text"
                      placeholder="Search city (e.g., Mumbai, Bangalore, Delhi)"
                      className="w-full px-4 py-2 border-2 border-slate-600 rounded-lg font-semibold focus:outline-none focus:border-primary bg-slate-700 text-white placeholder-gray-500"
                      onChange={(e) => {
                        const city = e.target.value;
                        if (city) setLocation(city);
                      }}
                    />

                    <div className="text-xs text-gray-400 font-bold">
                      Popular cities:
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {['Delhi', 'Mumbai', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad'].map(city => (
                        <button
                          key={city}
                          onClick={() => {
                            setLocation(city);
                            setShowLocationInput(false);
                          }}
                          className="text-left px-3 py-2 hover:bg-slate-700 rounded-lg text-sm font-bold text-gray-200"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Filter Button */}
            <button className="bg-slate-800 hover:bg-slate-700 text-gray-200 rounded-full px-6 py-3 flex items-center gap-2 shadow-md border-2 border-slate-700 hover:border-primary transition-all font-bold">
              <span className="text-2xl">🔽</span>
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>

          {/* Smart Price Estimate */}
          <div className="bg-gradient-to-r from-primary/30 to-accent/30 rounded-2xl p-4 border-2 border-primary/50 inline-block shadow-lg">
            <p className="text-sm text-gray-300 font-bold">💰 Smart Price Estimate:</p>
            <p className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{categoryPriceExample}</p>
          </div>
        </div>

        {/* ============ SERVICE CATEGORY TABS ============ */}
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory">
          {serviceCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setSearchQuery('');
              }}
              className={`flex items-center gap-2 px-5 py-3 rounded-full font-bold whitespace-nowrap transition-all border-2 snap-start ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-primary to-accent text-white border-primary shadow-lg'
                  : 'bg-slate-800 text-gray-200 border-slate-700 hover:border-primary shadow-md'
              }`}
            >
              <span className="text-2xl">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* ============ LEFT SIDEBAR: FILTERS ============ */}
          <div className="col-span-12 md:col-span-3 space-y-4">
            {/* Rating Filter */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 shadow-lg border-2 border-primary/30 hover:border-primary/60 transition-all">
              <h3 className="font-black text-lg text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4 flex items-center gap-2">⭐ Rating</h3>
              <div className="space-y-3">
                {[0, 4, 4.5, 4.8].map(rating => (
                  <button
                    key={rating}
                    onClick={() => setRatingFilter(rating)}
                    className={`w-full text-left p-3 rounded-xl font-bold transition-all border-2 ${
                      ratingFilter === rating
                        ? 'bg-primary/20 text-primary border-primary'
                        : 'bg-slate-700/50 text-gray-200 border-slate-600 hover:border-primary'
                    }`}
                  >
                    {ratingFilter === 0 ? '🌟 All Ratings' : `${ratingFilter}+ ⭐`}
                  </button>
                ))}
              </div>
            </div>

            {/* Distance Filter */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 shadow-lg border-2 border-primary/30 hover:border-primary/60 transition-all">
              <h3 className="font-black text-lg text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4 flex items-center gap-2">📍 Distance</h3>
              <div className="space-y-3">
                <input 
                  type="range" 
                  min="0" 
                  max="20" 
                  value={distanceFilter}
                  onChange={(e) => setDistanceFilter(Number.parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accentrange"
                />
                <p className="text-center font-black text-accent text-lg">Within {distanceFilter} km</p>
              </div>
            </div>

            {/* Availability Filter */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 shadow-lg border-2 border-primary/30 hover:border-primary/60 transition-all">
              <h3 className="font-black text-lg text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4 flex items-center gap-2">🟢 Availability</h3>
              <div className="space-y-2">
                {['all', 'Available', 'Busy'].map(status => (
                  <button
                    key={status}
                    onClick={() => setAvailabilityFilter(status)}
                    className={`w-full text-left p-3 rounded-xl font-bold transition-all border-2 ${
                      availabilityFilter === status
                        ? 'bg-primary/20 text-primary border-primary'
                        : 'bg-slate-700/50 text-gray-200 border-slate-600 hover:border-primary'
                    }`}
                  >
                    {availabilityFilter === 'all' ? '🔄 All Status' : `${availabilityFilter}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Options */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 shadow-lg border-2 border-primary/30 hover:border-primary/60 transition-all">
              <h3 className="font-black text-lg text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4 flex items-center gap-2">📊 Sort By</h3>
              <div className="space-y-2">
                {[
                  { value: 'popular', label: '🔥 Most Popular' },
                  { value: 'rating', label: '⭐ Highest Rated' },
                  { value: 'distance', label: '📍 Nearest' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setSortBy(opt.value)}
                    className={`w-full text-left p-3 rounded-lg font-bold transition-all border-2 ${
                      sortBy === opt.value
                        ? 'bg-primary/20 text-primary border-primary'
                        : 'bg-slate-700/50 text-gray-200 border-slate-600 hover:border-primary'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Count */}
            <div className="bg-gradient-to-br from-primary/30 to-accent/30 rounded-2xl p-5 text-white text-center shadow-lg border-2 border-primary/50">
              <p className="text-sm font-bold text-gray-300 mb-1">Available Workers</p>
              <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{sortedWorkers.length}</p>
            </div>
          </div>

          {/* ============ MAIN CONTENT: WORKER CARDS ============ */}
          <div className="col-span-12 md:col-span-6 space-y-4">
            {/* Results Header */}
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                {currentCategory?.name} Workers
              </h2>
              <p className="text-gray-300 font-bold">{sortedWorkers.length} found</p>
            </div>

            {sortedWorkers.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-4xl mb-4">🔍</p>
                <p className="text-xl font-bold text-gray-200">No workers found</p>
                <p className="text-gray-400">Try adjusting your filters</p>
              </div>
            ) : (
              sortedWorkers.map((worker) => (
                <div 
                  key={worker.id} 
                  className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border-2 border-primary/30 overflow-hidden hover:shadow-2xl hover:border-primary/60 transition-all group shadow-lg"
                >
                  {/* Card Header with Urgent Badge */}
                  <div className="relative p-5 bg-gradient-to-br from-slate-700 to-slate-800 border-b-2 border-slate-700">
                    {worker.isUrgent && (
                      <div className="absolute top-3 right-3 bg-red-500 text-white px-4 py-1 rounded-full text-xs font-black flex items-center gap-1 animate-pulse">
                        ⚡ URGENT
                      </div>
                    )}
                    
                    <div className="flex items-start gap-4">
                      {/* Worker Avatar */}
                      <div className="text-5xl">{worker.image}</div>
                      
                      {/* Worker Info */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-black text-white">{worker.name}</h3>
                          <div className="flex items-center gap-1 bg-yellow-500/20 px-3 py-1 rounded-full border border-yellow-500/50">
                            <span className="text-yellow-400 font-black">★</span>
                            <span className="text-white font-black">{worker.rating}</span>
                            <span className="text-xs text-gray-300">({worker.reviews})</span>
                          </div>
                        </div>
                        <p className="text-gray-300 font-bold text-sm">{worker.expertise.join(', ')}</p>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-4">
                    {/* Quick Stats */}
                    <div className="grid grid-cols-4 gap-2 text-center text-sm">
                      <div className="bg-blue-500/20 rounded-lg p-2 border border-blue-500/30">
                        <p className="font-black text-blue-400">{worker.experience}</p>
                        <p className="text-xs text-gray-400 font-bold">Experience</p>
                      </div>
                      <div className="bg-green-500/20 rounded-lg p-2 border border-green-500/30">
                        <p className="font-black text-green-400">{worker.distance}</p>
                        <p className="text-xs text-gray-400 font-bold">Distance</p>
                      </div>
                      <div className={`rounded-lg p-2 border ${worker.availability === 'Available' ? 'bg-green-500/20 border-green-500/30' : 'bg-red-500/20 border-red-500/30'}`}>
                        <p className={`font-black ${worker.availability === 'Available' ? 'text-green-400' : 'text-red-400'}`}>
                          {worker.availability === 'Available' ? '🟢' : '⏳'} {worker.availability === 'Available' ? 'Free' : 'Busy'}
                        </p>
                        <p className="text-xs text-gray-400 font-bold">Status</p>
                      </div>
                      <div className="bg-purple-500/20 rounded-lg p-2 border border-purple-500/30">
                        <p className="font-black text-purple-400">{worker.priceRange}</p>
                        <p className="text-xs text-gray-400 font-bold">Price</p>
                      </div>
                    </div>

                    {/* Price Range Highlight */}
                    <div className="bg-gradient-to-r from-primary/30 to-accent/30 rounded-xl p-3 border-2 border-primary/50">
                      <p className="text-xs text-gray-300 font-bold">Starting at</p>
                      <p className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent font-black text-lg">{worker.priceRange}</p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      {/* Chat Button */}
                      <button className="flex-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-black py-2 rounded-lg transition-all flex items-center justify-center gap-2 border border-blue-500/50">
                        💬 Chat
                      </button>
                      
                      {/* Call Button */}
                      <button className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-300 font-black py-2 rounded-lg transition-all flex items-center justify-center gap-2 border border-green-500/50">
                        📞 Call
                      </button>
                      
                      {/* View Details */}
                      <button 
                        onClick={() => setSelectedWorker(worker.id)}
                        className="flex-1 bg-slate-700/50 hover:bg-slate-700 text-gray-200 font-black py-2 rounded-lg transition-all border border-slate-600/50"
                      >
                        👁️ Details
                      </button>
                    </div>

                    {/* Book Now Button */}
                    <Button
                      onClick={() => navigate('/booking-details', { state: { worker } })}
                      className="w-full bg-gradient-to-r from-primary to-accent text-white font-black py-3 rounded-xl hover:shadow-lg transition-all active:scale-95"
                    >
                      ✅ Book Now
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* ============ RIGHT SIDEBAR: MAP PREVIEW ============ */}
          <div className="col-span-12 md:col-span-3">
            {/* Mini Map */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-lg border-2 border-primary/30 overflow-hidden sticky top-20">
              <div className="h-80 bg-gradient-to-br from-slate-700 to-slate-800 relative flex items-center justify-center border-b-2 border-slate-700">
                <div className="text-center">
                  <p className="text-5xl mb-2">🗺️</p>
                  <p className="font-black text-white">Worker Locations</p>
                  <p className="text-sm text-gray-300 font-bold mt-2">{sortedWorkers.length} nearby</p>
                </div>

                {/* Decorative pins */}
                <div className="absolute top-10 right-8 text-3xl animate-bounce">📍</div>
                <div className="absolute bottom-12 left-6 text-3xl animate-bounce" style={{animationDelay: '0.2s'}}>📍</div>
                <div className="absolute top-20 left-12 text-3xl animate-bounce" style={{animationDelay: '0.4s'}}>📍</div>
              </div>

              {/* Map Legend */}
              <div className="p-5 space-y-3 border-t-2 border-slate-700">
                <h3 className="font-black text-white mb-3">📦 Near you</h3>
                {sortedWorkers.slice(0, 3).map(worker => (
                  <button 
                    key={worker.id}
                    type="button"
                    onClick={() => navigate(`/services?worker=${worker.id}`)}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700/50 cursor-pointer transition-all text-left"
                  >
                    <div className="text-2xl">{worker.image}</div>
                    <div className="flex-1 min-w-0">
                      <p className="font-black text-sm text-white truncate">{worker.name}</p>
                      <p className="text-xs text-gray-400">{worker.distance}</p>
                    </div>
                    <div className="text-yellow-400 font-black">{worker.rating}⭐</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(59, 130, 246, 0.4);
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(59, 130, 246, 0.4);
          border: none;
        }

        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </MainLayout>
  );
}
