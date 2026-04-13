import { MainLayout } from '../layouts/MainLayout';
import { Button } from '../components/common/Button';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useState } from 'react';

export default function WorkersList() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get('service');
  const [sortBy, setSortBy] = useState('rating');

  // Mock workers data
  const workers = [
    {
      id: 1,
      name: 'Rajesh Singh',
      rating: 4.9,
      reviews: 342,
      experience: '8 years',
      startPrice: 100,
      endPrice: 300,
      availability: 'Available in 15 mins',
      image: '👨‍🔧',
      skills: ['Plumbing', 'Pipe Work', 'Installation'],
      responseTime: '2-5 mins',
      completionRate: '98%'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      rating: 4.8,
      reviews: 289,
      experience: '6 years',
      startPrice: 120,
      endPrice: 280,
      availability: 'Available in 25 mins',
      image: '👩‍🔧',
      skills: ['Plumbing', 'Leak Repair', 'Maintenance'],
      responseTime: '3-7 mins',
      completionRate: '97%'
    },
    {
      id: 3,
      name: 'Arjun Kumar',
      rating: 4.7,
      reviews: 256,
      experience: '5 years',
      startPrice: 100,
      endPrice: 250,
      availability: 'Available in 35 mins',
      image: '👨‍🔧',
      skills: ['Plumbing', 'Installation', 'Repair'],
      responseTime: '4-8 mins',
      completionRate: '96%'
    },
    {
      id: 4,
      name: 'Deepak Yadav',
      rating: 4.9,
      reviews: 310,
      experience: '7 years',
      startPrice: 110,
      endPrice: 290,
      availability: 'Available in 20 mins',
      image: '👨‍🔧',
      skills: ['Electrical', 'Maintenance', 'Installation'],
      responseTime: '2-6 mins',
      completionRate: '99%'
    },
    {
      id: 5,
      name: 'Sneha Verma',
      rating: 4.6,
      reviews: 198,
      experience: '4 years',
      startPrice: 90,
      endPrice: 220,
      availability: 'Available in 45 mins',
      image: '👩‍🔧',
      skills: ['Plumbing', 'Cleaning', 'Maintenance'],
      responseTime: '5-10 mins',
      completionRate: '95%'
    },
    {
      id: 6,
      name: 'Vikram Singh',
      rating: 4.8,
      reviews: 267,
      experience: '6 years',
      startPrice: 130,
      endPrice: 310,
      availability: 'Available in 30 mins',
      image: '👨‍🔧',
      skills: ['Electrical', 'Wiring', 'Installation'],
      responseTime: '3-7 mins',
      completionRate: '98%'
    }
  ];

  const sortedWorkers = [...workers].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'experience') return parseInt(b.experience) - parseInt(a.experience);
    if (sortBy === 'price') return a.startPrice - b.startPrice;
    return b.reviews - a.reviews;
  });

  const handleBookNow = (worker) => {
    navigate(`/booking-details?service=${serviceId}&worker=${worker.id}`, {
      state: { worker, serviceId }
    });
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-black mb-2 text-white">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Professional</span>
          </h1>
          <p className="text-gray-300 text-lg font-semibold">Select from verified, experienced professionals near you</p>
        </div>

        {/* Filters */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-white font-bold text-lg">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-700 border-2 border-primary/50 text-white rounded-lg px-6 py-3 font-bold hover:border-primary transition cursor-pointer"
              >
                <option value="rating">⭐ Top Rated</option>
                <option value="price">💰 Price (Low to High)</option>
                <option value="experience">📊 Most Experienced</option>
                <option value="popular">🔥 Most Popular</option>
              </select>
            </div>
            <p className="text-gray-300 font-semibold">
              Showing <span className="text-primary font-black">{sortedWorkers.length}</span> professionals
            </p>
          </div>
        </div>

        {/* Workers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {sortedWorkers.map((worker) => (
            <div key={worker.id} className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 shadow-2xl overflow-hidden hover:border-primary hover:shadow-lg hover:shadow-primary/50 transition-all">
              {/* Header */}
              <div className="bg-gradient-to-r from-primary to-accent px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="text-5xl">{worker.image}</div>
                  <div className="text-right">
                    <p className="text-yellow-300 font-black text-lg">{worker.rating}⭐</p>
                    <p className="text-white/80 text-xs font-bold">({worker.reviews} reviews)</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Name & Title */}
                <div>
                  <h3 className="text-2xl font-black text-white">{worker.name}</h3>
                  <p className="text-gray-400 text-sm font-bold">{worker.skills.join(', ')}</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-700/50 rounded-lg p-3 border border-slate-600 text-center">
                    <p className="text-gray-400 text-xs font-bold">Experience</p>
                    <p className="text-primary font-black">{worker.experience}</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-3 border border-slate-600 text-center">
                    <p className="text-gray-400 text-xs font-bold">Response</p>
                    <p className="text-primary font-black text-sm">{worker.responseTime}</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-3 border border-slate-600 text-center">
                    <p className="text-gray-400 text-xs font-bold">Completion</p>
                    <p className="text-primary font-black">{worker.completionRate}</p>
                  </div>
                </div>

                {/* Price & Availability */}
                <div className="space-y-2">
                  <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 rounded-lg p-3">
                    <p className="text-gray-300 text-sm font-bold">
                      Price Range: <span className="text-green-400 font-black">₹{worker.startPrice}-{worker.endPrice}</span>
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/50 rounded-lg p-3">
                    <p className="text-gray-300 text-sm font-bold">
                      📍 {worker.availability}
                    </p>
                  </div>
                </div>

                {/* Book Button */}
                <Button
                  onClick={() => handleBookNow(worker)}
                  className="w-full py-3 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all"
                >
                  🎯 Book Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
