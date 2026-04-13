import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';

export default function WorkerProfile() {
  const navigate = useNavigate();
  const [workers, setWorkers] = useState([]);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    specialties: [],
    experience: '',
    rating: 4.5,
    photo: null,
    photoPreview: null
  });

  const serviceOptions = ['Plumbing', 'Electrical', 'Cleaning', 'Painting', 'Carpentry', 'AC Repair'];

  useEffect(() => {
    const savedWorkers = JSON.parse(localStorage.getItem('workers') || '[]');
    setWorkers(savedWorkers);
  }, []);

  const handlePhotoSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          photo: reader.result,
          photoPreview: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSpecialtyToggle = (specialty) => {
    setFormData(prev => ({
      ...prev,
      specialties: prev.specialties.includes(specialty)
        ? prev.specialties.filter(s => s !== specialty)
        : [...prev.specialties, specialty]
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveWorker = () => {
    if (!formData.name || !formData.phone || formData.specialties.length === 0) {
      alert('Please fill all fields');
      return;
    }

    const newWorker = {
      id: Date.now(),
      name: formData.name,
      phone: formData.phone,
      specialties: formData.specialties,
      experience: formData.experience,
      rating: formData.rating,
      reviews: Math.floor(Math.random() * 300 + 50),
      photo: formData.photo,
      createdAt: new Date().toISOString()
    };

    const updatedWorkers = [...workers, newWorker];
    setWorkers(updatedWorkers);
    localStorage.setItem('workers', JSON.stringify(updatedWorkers));

    // Reset form
    setFormData({
      name: '',
      phone: '',
      specialties: [],
      experience: '',
      rating: 4.5,
      photo: null,
      photoPreview: null
    });
    setShowForm(false);
    setSelectedWorker(newWorker);
  };

  const handleDeleteWorker = (workerId) => {
    const updatedWorkers = workers.filter(w => w.id !== workerId);
    setWorkers(updatedWorkers);
    localStorage.setItem('workers', JSON.stringify(updatedWorkers));
    setSelectedWorker(null);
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
            <h1 className="text-5xl font-black text-white">Worker Profiles</h1>
            <p className="text-xl text-gray-400 mt-2">Manage and upload worker profiles</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Workers List */}
            <div className="lg:col-span-2 space-y-4">
              {/* Add Worker Button */}
              <button
                onClick={() => setShowForm(!showForm)}
                className="w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-2xl hover:shadow-lg hover:shadow-primary/50 transition-all text-lg"
              >
                {showForm ? '✕ Cancel' : '+ Add New Worker'}
              </button>

              {/* Add Worker Form */}
              {showForm && (
                <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-8 animate-slideInUp">
                  <h2 className="text-2xl font-bold text-white mb-6">Create Worker Profile</h2>
                  
                  <div className="space-y-6">
                    {/* Photo Upload */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-3">📷 Worker Photo</label>
                      <div className="border-2 border-dashed border-white/30 rounded-2xl p-8 text-center cursor-pointer hover:border-primary/50 transition-all">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoSelect}
                          className="hidden"
                          id="photoInput"
                        />
                        <label htmlFor="photoInput" className="cursor-pointer">
                          {formData.photoPreview ? (
                            <div className="flex flex-col items-center">
                              <img
                                src={formData.photoPreview}
                                alt="Preview"
                                className="w-32 h-32 rounded-2xl object-cover mb-3"
                              />
                              <p className="text-primary font-bold">Change Photo</p>
                            </div>
                          ) : (
                            <div className="py-8">
                              <p className="text-4xl mb-2">📸</p>
                              <p className="text-white font-bold">Drop image here or click to select</p>
                              <p className="text-gray-400 text-sm mt-2">PNG, JPG, GIF up to 10MB</p>
                            </div>
                          )}
                        </label>
                      </div>
                    </div>

                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">👤 Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Worker name"
                        className="w-full px-4 py-3 bg-slate-800/30 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-primary/50"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">📱 Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="10-digit mobile"
                        maxLength="10"
                        className="w-full px-4 py-3 bg-slate-800/30 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-primary/50"
                      />
                    </div>

                    {/* Experience */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">⏰ Years of Experience</label>
                      <input
                        type="number"
                        name="experience"
                        value={formData.experience}
                        onChange={handleInputChange}
                        placeholder="e.g., 5"
                        className="w-full px-4 py-3 bg-slate-800/30 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-primary/50"
                      />
                    </div>

                    {/* Specialties */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-3">🔧 Specialties</label>
                      <div className="grid grid-cols-2 gap-3">
                        {serviceOptions.map((specialty) => (
                          <button
                            key={specialty}
                            onClick={() => handleSpecialtyToggle(specialty)}
                            className={`px-4 py-3 rounded-lg font-bold transition-all ${
                              formData.specialties.includes(specialty)
                                ? 'bg-gradient-to-r from-primary to-accent text-white'
                                : 'bg-white/10 border border-white/20 text-gray-400 hover:border-white/30'
                            }`}
                          >
                            {specialty}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Rating */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">⭐ Initial Rating</label>
                      <div className="flex gap-2">
                        {[3.5, 4.0, 4.5, 4.8, 4.9].map((rating) => (
                          <button
                            key={rating}
                            onClick={() => setFormData(prev => ({...prev, rating}))}
                            className={`px-4 py-2 rounded-lg font-bold transition-all ${
                              formData.rating === rating
                                ? 'bg-gradient-to-r from-primary to-accent text-white'
                                : 'bg-white/10 border border-white/20 text-gray-400'
                            }`}
                          >
                            ⭐ {rating}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      onClick={handleSaveWorker}
                      className="w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all text-lg"
                    >
                      💾 Save Worker Profile
                    </button>
                  </div>
                </div>
              )}

              {/* Workers Grid */}
              <div className="space-y-4">
                {workers.length === 0 ? (
                  <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-12 text-center">
                    <p className="text-4xl mb-4">👷</p>
                    <p className="text-gray-400 text-lg">No worker profiles yet. Add one!</p>
                  </div>
                ) : (
                  workers.map((worker) => (
                    <div
                      key={worker.id}
                      onClick={() => setSelectedWorker(worker)}
                      className={`backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border rounded-3xl p-6 cursor-pointer transition-all transform hover:scale-102 ${
                        selectedWorker?.id === worker.id
                          ? 'border-primary/80 bg-primary/10'
                          : 'border-white/30 hover:border-primary/50'
                      }`}
                    >
                      <div className="flex gap-6 items-start">
                        {/* Photo */}
                        <div className="w-24 h-24 rounded-2xl flex-shrink-0 overflow-hidden bg-slate-800 flex items-center justify-center text-4xl">
                          {worker.photo ? (
                            <img src={worker.photo} alt={worker.name} className="w-full h-full object-cover" />
                          ) : (
                            '📷'
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-white">{worker.name}</h3>
                          <p className="text-gray-400 text-sm">📱 {worker.phone}</p>
                          <div className="flex gap-2 mt-2 flex-wrap">
                            {worker.specialties.map((spec) => (
                              <span key={spec} className="px-2 py-1 bg-primary/20 border border-primary/50 text-primary rounded text-xs font-bold">
                                {spec}
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-4 mt-3 text-sm">
                            <span className="text-yellow-400 font-bold">⭐ {worker.rating}</span>
                            <span className="text-gray-400">{worker.reviews} reviews</span>
                            <span className="text-gray-400">{worker.experience} years exp.</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Worker Details Sidebar */}
            <div>
              {selectedWorker ? (
                <div className="sticky top-24 backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-primary/30 rounded-3xl p-8 animate-slideInUp">
                  <h2 className="text-2xl font-bold text-white mb-6">Profile Details</h2>

                  {/* Large Photo */}
                  <div className="w-full h-48 rounded-2xl overflow-hidden mb-6 bg-slate-800 flex items-center justify-center text-6xl border border-white/10">
                    {selectedWorker.photo ? (
                      <img src={selectedWorker.photo} alt={selectedWorker.name} className="w-full h-full object-cover" />
                    ) : (
                      '👷'
                    )}
                  </div>

                  {/* Details */}
                  <div className="space-y-4 mb-6">
                    <div className="border-b border-white/10 pb-4">
                      <p className="text-gray-400 text-sm">Name</p>
                      <p className="text-xl font-bold text-white">{selectedWorker.name}</p>
                    </div>
                    <div className="border-b border-white/10 pb-4">
                      <p className="text-gray-400 text-sm">Phone</p>
                      <p className="text-xl font-bold text-white">{selectedWorker.phone}</p>
                    </div>
                    <div className="border-b border-white/10 pb-4">
                      <p className="text-gray-400 text-sm">Experience</p>
                      <p className="text-xl font-bold text-white">{selectedWorker.experience} years</p>
                    </div>
                    <div className="border-b border-white/10 pb-4">
                      <p className="text-gray-400 text-sm">Rating</p>
                      <p className="text-xl font-bold text-yellow-400">⭐ {selectedWorker.rating}</p>
                    </div>
                    <div className="pb-4">
                      <p className="text-gray-400 text-sm mb-2">Specialties</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedWorker.specialties.map((spec) => (
                          <span key={spec} className="px-3 py-1 bg-accent/20 border border-accent/50 text-accent rounded-lg text-xs font-bold">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3">
                    <button
                      onClick={() => handleDeleteWorker(selectedWorker.id)}
                      className="w-full py-3 bg-red-500/20 border border-red-500/50 text-red-300 font-bold rounded-xl hover:bg-red-500/30 transition-all"
                    >
                      🗑️ Delete Profile
                    </button>
                  </div>
                </div>
              ) : (
                <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-8 text-center">
                  <p className="text-4xl mb-4">👷</p>
                  <p className="text-gray-400">Select a worker to view details</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/booking-flow')}
              className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-6 text-center hover:border-primary/50 transition-all hover:scale-105 transform"
            >
              <div className="text-4xl mb-3">✨</div>
              <h3 className="font-bold text-white text-lg">Book a Service</h3>
            </button>

            <button
              onClick={() => navigate('/')}
              className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-6 text-center hover:border-primary/50 transition-all hover:scale-105 transform"
            >
              <div className="text-4xl mb-3">🏠</div>
              <h3 className="font-bold text-white text-lg">Home</h3>
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
