import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';

export default function BookingFlow() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Service Selection, 2: Details, 3: Confirmation
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    serviceType: '',
    date: '',
    time: '',
    address: '',
    phone: '',
    name: '',
    description: ''
  });

  useEffect(() => {
    // Load bookings from localStorage
    const savedBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    setBookings(savedBookings);
  }, []);

  const services = [
    { id: 1, name: 'Plumbing', icon: '🚰', price: 299, desc: 'Pipes, leaks, repairs' },
    { id: 2, name: 'Electrical', icon: '⚡', price: 349, desc: 'Wiring, repairs, installation' },
    { id: 3, name: 'Cleaning', icon: '🧹', price: 199, desc: 'Home & office cleaning' },
    { id: 4, name: 'Painting', icon: '🎨', price: 399, desc: 'Interior & exterior' },
    { id: 5, name: 'Carpentry', icon: '🔨', price: 449, desc: 'Furniture & repairs' },
    { id: 6, name: 'AC Repair', icon: '❄️', price: 299, desc: 'Installation & service' }
  ];

  const workers = [
    { id: 1, name: 'Rajesh', rating: 4.8, reviews: 245, image: '👨‍🔧', service: 'Plumbing' },
    { id: 2, name: 'Priya', rating: 4.9, reviews: 312, image: '👩‍🔧', service: 'Electrical' },
    { id: 3, name: 'Amit', rating: 4.7, reviews: 189, image: '👨‍🔧', service: 'Cleaning' },
    { id: 4, name: 'Neha', rating: 4.9, reviews: 267, image: '👩‍🔧', service: 'Painting' }
  ];

  const handleServiceSelect = (service) => {
    setFormData(prev => ({ ...prev, serviceType: service.name }));
    setStep(2);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleConfirmBooking = () => {
    // Validation check
    if (!formData.name || formData.name.trim() === '') {
      alert('❌ Please enter your name');
      return;
    }
    if (!formData.phone || formData.phone.length !== 10) {
      alert('❌ Please enter a valid 10-digit phone number');
      return;
    }
    if (!formData.address || formData.address.trim() === '') {
      alert('❌ Please enter your address');
      return;
    }
    if (!formData.date) {
      alert('❌ Please select a date');
      return;
    }
    if (!formData.time) {
      alert('❌ Please select a time');
      return;
    }

    try {
      // Generate unique booking ID
      const bookingId = 'BH' + Date.now().toString().slice(-8);
      const selectedService = services.find(s => s.name === formData.serviceType);
      const selectedWorker = workers.find(w => w.service === formData.serviceType);

      const newBooking = {
        id: bookingId,
        serviceType: formData.serviceType,
        date: formData.date,
        time: formData.time,
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        description: formData.description,
        price: selectedService?.price || 0,
        status: 'Confirmed',
        paymentStatus: 'Pending',
        worker: selectedWorker || null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        location: { lat: 28.6139, lng: 77.2090 },
        workerLocation: { lat: 28.6100, lng: 77.2100 }
      };

      // Save to localStorage
      const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
      const updatedBookings = [...existingBookings, newBooking];
      localStorage.setItem('bookings', JSON.stringify(updatedBookings));

      console.log('✅ Booking created:', bookingId);
      console.log('📊 Current bookings:', updatedBookings);

      setStep(3);
      
      // Redirect to tracking after 2 seconds
      setTimeout(() => {
        console.log('🚀 Navigating to tracking...');
        navigate(`/tracking/${bookingId}`);
      }, 2000);
    } catch (error) {
      console.error('❌ Error creating booking:', error);
      alert('❌ Error creating booking. Please try again.');
    }
  };

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black">
        {/* Background Effects */}
        <div className="fixed inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse"></div>
          <div className="absolute bottom-32 right-10 w-72 h-72 bg-accent/30 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 py-20">
          {/* Progress */}
          <div className="flex justify-between items-center mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                  step >= s ? 'bg-gradient-to-r from-primary to-accent text-white' : 'bg-white/10 text-gray-400'
                }`}>
                  {s === 1 ? '🛍️' : s === 2 ? '📝' : '✓'}
                </div>
                {s < 3 && (
                  <div className={`w-24 h-1 mx-2 ${step > s ? 'bg-gradient-to-r from-primary to-accent' : 'bg-white/10'}`}></div>
                )}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="animate-slideInUp">
              <h1 className="text-5xl font-black text-white text-center mb-4">Select a Service</h1>
              <p className="text-xl text-gray-300 text-center mb-12">Choose the service you need</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleServiceSelect(service)}
                    className="group backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-8 text-center cursor-pointer relative overflow-hidden hover:border-primary/50 transition-all hover:scale-105 transform"
                    style={{perspective: '1000px'}}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                      <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">{service.icon}</div>
                      <h3 className="text-2xl font-bold text-white mb-2">{service.name}</h3>
                      <p className="text-gray-400 text-sm mb-4">{service.desc}</p>
                      <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                        ₹{service.price}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-slideInUp max-w-2xl mx-auto">
              <h1 className="text-5xl font-black text-white text-center mb-4">Booking Details</h1>
              
              <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-8 md:p-12">
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">📋 Service Type</label>
                    <input
                      type="text"
                      value={formData.serviceType}
                      disabled
                      className="w-full px-4 py-3 bg-slate-800/30 border border-white/10 rounded-xl text-white font-bold cursor-not-allowed"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">📅 Date</label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-800/30 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">⏰ Time</label>
                      <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-800/30 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">👤 Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-slate-800/30 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-primary/50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">📱 Phone</label>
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

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">📍 Address</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Complete address for service"
                      rows="3"
                      className="w-full px-4 py-3 bg-slate-800/30 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 resize-none"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">📝 Additional Details</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Describe the issue or requirement"
                      rows="3"
                      className="w-full px-4 py-3 bg-slate-800/30 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 resize-none"
                    ></textarea>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 py-4 bg-white/10 border border-white/30 text-white font-bold rounded-xl hover:bg-white/20 transition-all"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmBooking}
                      className="flex-1 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-primary/50 transition-all"
                    >
                      Confirm & Pay →
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-slideInUp max-w-2xl mx-auto text-center">
              <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-12">
                <div className="text-7xl mb-6 animate-bounce">✅</div>
                <h1 className="text-4xl font-black text-white mb-4">Booking Confirmed!</h1>
                <p className="text-xl text-gray-300 mb-8">Redirecting to payment & tracking...</p>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-accent animate-pulse"></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
