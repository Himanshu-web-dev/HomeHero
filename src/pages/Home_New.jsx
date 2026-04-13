import { MainLayout } from '../layouts/MainLayout';
import { Button } from '../components/common/Button';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <div className="space-y-24">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center max-w-4xl mx-auto px-4">
            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
              Professional Home Services,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">
                Instantly
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 font-semibold max-w-2xl mx-auto">
              Book verified professionals in seconds. Real-time tracking. Your satisfaction guaranteed.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center mb-16">
              <Button 
                onClick={() => navigate('/services')}
                className="px-12 py-5 text-lg font-black bg-gradient-to-r from-primary to-accent text-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                🚀 Browse Services
              </Button>
              <Button className="px-12 py-5 text-lg font-black border-2 border-slate-300 text-slate-900 rounded-xl hover:border-primary hover:text-primary transition-all">
                📹 Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8">
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">150K+</p>
                <p className="text-gray-600 font-bold mt-2">Happy Customers</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">4.9★</p>
                <p className="text-gray-600 font-bold mt-2">Average Rating</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">5000+</p>
                <p className="text-gray-600 font-bold mt-2">Professionals</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-black mb-4 text-center text-slate-900">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">HomeHero?</span>
            </h2>
            <p className="text-center text-lg text-gray-600 mb-16 font-semibold">Everything you need for quality home services</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: '✓', title: 'Verified Professionals', desc: 'Background checked & insured' },
                { icon: '⏱', title: '15 Min Booking', desc: 'Book in 60 seconds, no hassle' },
                { icon: '📍', title: 'Live Tracking', desc: 'Real-time GPS updates' },
                { icon: '💰', title: 'Transparent Pricing', desc: 'No hidden charges ever' },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-primary shadow-lg hover:shadow-xl transition-all">
                  <div className="text-5xl font-black mb-4">{item.icon}</div>
                  <h3 className="text-xl font-black text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 font-semibold">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-gradient-to-r from-slate-50 to-white rounded-3xl">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-5xl md:text-6xl font-black mb-4 text-center text-slate-900">
              Popular <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Services</span>
            </h2>
            <p className="text-center text-lg text-gray-600 mb-16 font-semibold">Starting from ₹100</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {[
                { icon: '🔧', name: 'Plumbing', desc: 'Tap repair, pipe fixing, drainage' },
                { icon: '⚡', name: 'Electrical', desc: 'Wiring, socket repair, installation' },
                { icon: '🧹', name: 'Cleaning', desc: 'Deep cleaning, kitchen, bathroom' },
              ].map((service, i) => (
                <div key={i} className="bg-white rounded-2xl p-8 border-2 border-gray-200 text-center hover:shadow-lg transition-all">
                  <div className="text-6xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2">{service.name}</h3>
                  <p className="text-gray-600 font-semibold">{service.desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Button 
                onClick={() => navigate('/services')}
                className="px-10 py-4 text-lg font-black bg-gradient-to-r from-primary to-accent text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                View All Services
              </Button>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-black mb-4 text-center text-slate-900">
              What Customers <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Say</span>
            </h2>
            <p className="text-center text-lg text-gray-600 mb-16 font-semibold">Rated by 150K+ satisfied customers</p>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: 'Rajesh Kumar', text: 'Amazing service! Professional and on-time. Highly satisfied!', rating: 5 },
                { name: 'Priya Sharma', text: 'Live tracking was so helpful. Best experience ever!', rating: 5 },
                { name: 'Amit Patel', text: 'Reliable, affordable, and quality work. My go-to app!', rating: 5 },
              ].map((review, i) => (
                <div key={i} className="bg-white rounded-2xl p-8 border-2 border-gray-200 shadow-lg hover:shadow-xl transition-all">
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, j) => (
                      <span key={j} className="text-2xl text-yellow-400">★</span>
                    ))}
                  </div>
                  <p className="text-gray-700 font-semibold mb-4 italic">"{review.text}"</p>
                  <p className="font-black text-slate-900">— {review.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary via-accent to-secondary rounded-3xl text-white">
          <div className="text-center max-w-2xl mx-auto px-4">
            <h2 className="text-5xl md:text-6xl font-black mb-6">Ready to Get Started?</h2>
            <p className="text-xl font-semibold mb-10">Join 150,000+ satisfied customers today</p>
            <Button 
              onClick={() => navigate('/services')}
              className="px-12 py-5 text-lg font-black bg-white text-primary rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              🚀 Book Now
            </Button>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}