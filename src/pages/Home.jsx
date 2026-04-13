import { MainLayout } from '../layouts/MainLayout';
import { Footer } from '../components/common/Footer';
import { Button } from '../components/common/Button';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <div className="space-y-24">
        {/* ========== PREMIUM HERO ========== */}
        <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 md:px-8 overflow-hidden">
          <div className="absolute inset-0 -z-50 bg-gradient-to-br from-slate-900 via-primary/20 to-accent/20">
            <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary/40 to-transparent rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
            <div className="absolute top-1/3 right-0 w-96 h-96 bg-gradient-to-br from-accent/40 to-transparent rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" style={{animationDelay: '2s'}}></div>
            <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-gradient-to-br from-secondary/40 to-transparent rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" style={{animationDelay: '4s'}}></div>
          </div>

          <div className="relative z-10 text-center px-4 md:px-8 max-w-6xl">
            <div className="inline-block mb-6 px-6 py-3 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full border-2 border-primary/50 backdrop-blur-md shadow-xl">
              <span className="text-sm font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">⚡ #1 Trusted Home Services Platform in India</span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 text-white leading-tight float3d">
              Professional Home Services, <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-primary to-secondary rotate3d">Instantly</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto font-semibold leading-relaxed float3d stagger2">
              🔥 <span className="text-primary font-black">Book in 60 seconds</span> • 📍 <span className="text-accent font-black">Real-time tracking</span> • ⭐ <span className="text-secondary font-black">100% guaranteed</span>
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center mb-16">
              <Button onClick={() => navigate('/booking-flow')} className="group px-12 py-5 text-lg font-bold bg-gradient-to-r from-primary via-accent to-primary text-white rounded-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 shadow-xl">
                <span className="flex items-center gap-2">
                  🚀 Book Service Now <span className="group-hover:translate-x-2 transition-transform">→</span>
                </span>
              </Button>
              <Button className="px-12 py-5 text-lg font-bold border-2 border-white text-white rounded-xl hover:bg-white hover:text-primary transition-all duration-300 shadow-xl backdrop-blur-sm">
                📹 Watch Demo
              </Button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 pt-12 border-t-2 border-primary/30">
              <div className="bg-gradient-to-br from-primary/20 to-transparent rounded-2xl p-6 backdrop-blur-sm border border-primary/30">
                <div className="text-5xl font-black bg-gradient-to-r from-yellow-300 to-primary bg-clip-text text-transparent mb-2 bounce3d">150K+</div>
                <p className="text-sm text-gray-300 font-bold">Happy Customers</p>
              </div>
              <div className="bg-gradient-to-br from-accent/20 to-transparent rounded-2xl p-6 backdrop-blur-sm border border-accent/30">
                <div className="text-5xl font-black bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent mb-2 spinY3d stagger2">4.9★</div>
                <p className="text-sm text-gray-300 font-bold">Average Rating</p>
              </div>
              <div className="bg-gradient-to-br from-secondary/20 to-transparent rounded-2xl p-6 backdrop-blur-sm border border-secondary/30">
                <div className="text-5xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2 spinX3d stagger4">5000+</div>
                <p className="text-sm text-gray-300 font-bold">Professionals</p>
              </div>
            </div>
          </div>
        </section>

        {/* ========== ABOUT HOMEHERO ========== */}
        <section className="py-24 px-4 md:px-8 bg-gradient-to-r from-slate-900 via-primary/10 to-slate-900 text-white rounded-3xl shadow-2xl border-2 border-primary/30">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight bg-gradient-to-r from-yellow-300 to-primary bg-clip-text text-transparent float3d">
                  Who We Are
                </h2>
                <p className="text-lg text-gray-200 mb-4 leading-relaxed font-semibold">
                  HomeHero is India's most trusted home services marketplace. Founded in 2020, we've revolutionized how millions of Indians access quality home services.
                </p>
                <p className="text-lg text-gray-200 mb-6 leading-relaxed font-semibold">
                  We connect you with vetted professionals for plumbing, electrical, cleaning, painting, carpentry, and HVAC services.
                </p>
                <p className="text-lg text-gray-200 leading-relaxed font-bold">
                  Our mission: <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-secondary">Make quality home services accessible, affordable, and reliable for every Indian home.</span>
                </p>
              </div>
              <div className="bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl p-12 border-2 border-primary/50 shadow-2xl backdrop-blur-sm">
                <div className="space-y-8">
                  <div className="bg-gradient-to-r from-primary/20 to-transparent p-6 rounded-2xl border border-primary/50 pop3d stagger1">
                    <div className="text-6xl font-black bg-gradient-to-r from-yellow-300 to-primary bg-clip-text text-transparent mb-2 bounce3d">2020</div>
                    <p className="text-gray-200 font-bold text-lg">Founded</p>
                  </div>
                  <div className="bg-gradient-to-r from-accent/20 to-transparent p-6 rounded-2xl border border-accent/50 pop3d stagger2">
                    <div className="text-6xl font-black bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent mb-2 spinZ3d">500K+</div>
                    <p className="text-gray-200 font-bold text-lg">Services Completed</p>
                  </div>
                  <div className="bg-gradient-to-r from-secondary/20 to-transparent p-6 rounded-2xl border border-secondary/50 pop3d stagger3">
                    <div className="text-6xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2 morph3d">18</div>
                    <p className="text-gray-200 font-bold text-lg">Cities Covered</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== WHY CHOOSE HOMEHERO ========== */}
        <section className="py-24 px-4 md:px-8 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-6xl md:text-7xl font-black text-center mb-4 text-white">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-primary">HomeHero?</span>
            </h2>
            <p className="text-center text-xl text-gray-300 mb-16 font-semibold">
              Everything you need for premium home services
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: '✓', title: 'Verified Trust', desc: 'Background checks, skill verification, insurance coverage' },
                { icon: '⏱', title: '15 Min Booking', desc: 'Book in 60 seconds. No long forms, no complexity' },
                { icon: '📍', title: 'Live Tracking', desc: 'Real-time GPS tracking. Know exactly when professional arrives' },
                { icon: '💰', title: 'Transparent Pricing', desc: 'No hidden charges. Clear pricing upfront' },
                { icon: '⭐', title: '100% Guarantee', desc: 'Satisfaction guarantee. If unsatisfied, we redo free' },
                { icon: '🔒', title: 'Safe Payment', desc: 'Multiple payment options. Pay online or cash' },
                { icon: '📞', title: '24/7 Support', desc: 'Chat, call, or email support. Always here to help' },
                { icon: '🏆', title: '4.9★ Rating', desc: 'Rated by 150K+ customers. Highest ranked in India' },
              ].map((item, idx) => (
                <div key={idx} className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 border-2 border-primary/30 hover:border-primary hover:shadow-2xl transition-all bg-slate-800/50 backdrop-blur-sm group card3d">
                  <div className="text-5xl font-black mb-4 inline-block group-hover:scale-125 transition-transform rotate3d group-hover:spinY3d">{item.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-300 transition">{item.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== HOW IT WORKS ========== */}
        <section className="py-24 px-4 md:px-8 bg-gradient-to-r from-slate-900 via-primary/20 to-slate-900 rounded-3xl shadow-2xl">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-black text-center mb-4 text-white">
              Our Simple <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-primary">Process</span>
            </h2>
            <p className="text-center text-xl text-gray-300 mb-16 font-semibold">
              4 steps to expert home services
            </p>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { num: '1', title: 'Choose Service', desc: 'Select from plumbing, electrical, cleaning, painting, carpentry, HVAC', icon: '🎯' },
                { num: '2', title: 'Pick Time', desc: 'Choose your preferred date and time. We show nearby professionals', icon: '📅' },
                { num: '3', title: 'Track Real-Time', desc: 'Professional confirmed. Live tracking shows exact arrival time', icon: '📍' },
                { num: '4', title: 'Enjoy & Review', desc: 'Service completed to your satisfaction. Rate and review', icon: '⭐' },
              ].map((item, idx) => (
                <div key={idx} className="relative pop3d">
                  <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 border-2 border-primary/50 shadow-xl backdrop-blur-sm group hover:border-primary hover:shadow-2xl transition-all float3d">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-3xl font-black text-white mb-6 group-hover:scale-125 transition-transform rotate3d">
                      {item.num}
                    </div>
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-yellow-300 transition">{item.title}</h3>
                    <p className="text-gray-200 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                  {idx < 3 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-1 bg-gradient-to-r from-primary to-accent transform -translate-y-1/2"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== PROFESSIONALS ========== */}
        <section className="py-24 px-4 md:px-8 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-6xl md:text-7xl font-black text-center mb-4 text-white">
              Professionals <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Available Now</span>
            </h2>
            <p className="text-center text-xl text-gray-300 mb-16 font-semibold">
              5000+ verified experts ready to serve you
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { service: 'Plumbing', worker: 'Rajesh Singh', rating: 4.9, reviews: 342, avatar: '👨‍🔧', available: true, waitTime: '12 mins', price: '₹100+', exp: '8 yrs' },
                { service: 'Electrical', worker: 'Amit Kumar', rating: 4.8, reviews: 256, avatar: '👨‍🔧', available: true, waitTime: '8 mins', price: '₹120+', exp: '6 yrs' },
                { service: 'Cleaning', worker: 'Priya Sharma', rating: 4.9, reviews: 412, avatar: '👩‍🏭', available: true, waitTime: '5 mins', price: '₹80+', exp: '5 yrs' },
                { service: 'Painting', worker: 'Vikram Reddy', rating: 4.7, reviews: 178, avatar: '👨‍🎨', available: false, waitTime: '2 hrs', price: '₹150+', exp: '10 yrs' },
                { service: 'Carpentry', worker: 'Suresh Verma', rating: 4.8, reviews: 289, avatar: '👨‍🔧', available: true, waitTime: '18 mins', price: '₹180+', exp: '12 yrs' },
                { service: 'HVAC', worker: 'Nikhil Patel', rating: 4.9, reviews: 154, avatar: '👨‍🔧', available: true, waitTime: '10 mins', price: '₹140+', exp: '9 yrs' },
              ].map((item, idx) => (
                <div key={idx} className="bg-gradient-to-br from-white to-slate-50 rounded-2xl border-2 border-slate-200 hover:border-primary hover:shadow-2xl transition-all p-6 group flipCorner3d">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-xs font-bold text-primary uppercase tracking-widest">{item.service}</p>
                      <h3 className="text-2xl font-bold text-slate-900 group-hover:text-primary transition">{item.worker}</h3>
                    </div>
                    <span className="text-4xl rotate3d">{item.avatar}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-bold text-slate-900 text-lg">{item.rating}★</span>
                    <span className="text-sm text-slate-600 font-semibold">({item.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between mb-4 pb-4 border-b-2 border-slate-200">
                    <span className="text-sm text-slate-700"><span className="font-bold text-slate-900">{item.exp}</span> exp</span>
                    <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-lg">{item.price}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-5">
                    <div className={`w-3 h-3 rounded-full ${item.available ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                    <span className={`text-sm font-bold ${item.available ? 'text-green-600' : 'text-yellow-600'}`}>
                      {item.available ? `📍 ${item.waitTime}` : `⏱ Can't take now`}
                    </span>
                  </div>
                  <Button className={`w-full py-3 rounded-xl font-bold text-white transition-all shadow-lg ${item.available ? 'bg-gradient-to-r from-primary to-accent hover:scale-105' : 'bg-gray-400 cursor-not-allowed'}`}>
                    {item.available ? '🚀 Book Now' : '👁 View Profile'}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== SERVICES & PRICING ========== */}
        <section className="py-24 px-4 md:px-8 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 rounded-3xl">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-6xl md:text-7xl font-black text-center mb-4 text-white">
              Expert Service <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Packages</span>
            </h2>
            <p className="text-center text-xl text-gray-300 mb-16 font-semibold">
              Professional solutions for every budget
            </p>

            <div className="space-y-12">
              {[
                {
                  name: 'Plumbing', icon: '🔧', 
                  packages: [
                    { level: 'Basic', price: '₹100', time: '30 mins', details: 'General plumbing, PVC repairs' },
                    { level: 'Standard', price: '₹199', time: '1-2 hrs', details: 'Tap replacement, Pipe installation', popular: true },
                    { level: 'Premium', price: '₹349', time: '2-3 hrs', details: 'Complete bathroom setup' },
                  ]
                },
                {
                  name: 'Electrical', icon: '⚡', 
                  packages: [
                    { level: 'Basic', price: '₹120', time: '30 mins', details: 'Bulb/socket replacement' },
                    { level: 'Standard', price: '₹229', time: '1-2 hrs', details: 'Panel wiring, Circuit repairs', popular: true },
                    { level: 'Premium', price: '₹379', time: '2-4 hrs', details: 'Complete electrical audit' },
                  ]
                },
              ].map((service, idx) => (
                <div key={idx} className="bg-gradient-to-br from-slate-700/50 to-slate-600/50 rounded-2xl border-2 border-slate-600 p-8 shadow-lg hover:shadow-2xl hover:border-primary transition-all backdrop-blur-sm">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="text-6xl">{service.icon}</div>
                    <div>
                      <h3 className="text-4xl font-black text-white">{service.name}</h3>
                      <p className="text-primary font-bold">Multiple options available</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-3 gap-6">
                    {service.packages.map((pkg, i) => (
                      <div key={i} className={`rounded-2xl p-8 transition-all ${pkg.popular ? 'bg-gradient-to-br from-primary/30 to-accent/30 border-2 border-primary shadow-xl hover:shadow-2xl transform hover:scale-105' : 'bg-slate-700/30 border-2 border-slate-600 hover:border-primary hover:shadow-lg'}`}>
                        {pkg.popular && (
                          <div className="inline-block bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-full text-xs font-bold mb-4">
                            🌟 Most Popular
                          </div>
                        )}
                        <h4 className="text-2xl font-black text-white mb-4">{pkg.level}</h4>
                        <div className="mb-6">
                          <p className="text-5xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">{pkg.price}</p>
                          <p className="text-sm text-gray-300 font-bold">⏱ {pkg.time}</p>
                        </div>
                        <p className="text-gray-300 font-bold mb-6">{pkg.details}</p>
                        <Button className={`w-full py-3 rounded-xl font-bold transition-all ${pkg.popular ? 'bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:scale-105' : 'border-2 border-slate-500 text-gray-300 hover:border-primary hover:text-primary'}`}>
                          {pkg.popular ? '🚀 Book Now' : 'Select'}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== TESTIMONIALS ========== */}
        <section className="py-24 px-4 md:px-8 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-6xl md:text-7xl font-black text-center mb-4 text-white">
              What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Customers</span> Say
            </h2>
            <p className="text-center text-xl text-gray-300 mb-16 font-semibold">
              150,000+ happy customers trust HomeHero
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: 'Rajesh Kumar', text: 'Excellent service! The plumber arrived on time and fixed everything professionally. Best experience ever!', rating: 5 },
                { name: 'Priya Sharma', text: 'Live tracking feature is amazing. I knew exactly when the technician was arriving. Highly recommend this app!', rating: 5 },
                { name: 'Amit Patel', text: 'Professional, affordable, and reliable. HomeHero is now my go-to for all home maintenance needs.', rating: 5 },
              ].map((testimonial, idx) => (
                <div key={idx} className="bg-gradient-to-br from-slate-700/50 to-slate-600/50 rounded-2xl border-2 border-slate-600 p-8 shadow-lg hover:shadow-2xl hover:border-primary transition-all backdrop-blur-sm flip3d">
                  <div className="flex gap-1 mb-4 float3d">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-3xl text-yellow-400 font-black">★</span>
                    ))}
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed mb-6 italic font-medium">"{testimonial.text}"</p>
                  <p className="font-bold text-white text-lg group-hover:text-primary transition">— {testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== SECURITY & TRUST ========== */}
        <section className="py-24 px-4 md:px-8 bg-gradient-to-r from-slate-900 via-primary/10 to-slate-900 text-white rounded-3xl shadow-2xl border-2 border-primary/30">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-black text-center mb-4 bg-gradient-to-r from-yellow-300 to-primary bg-clip-text text-transparent">
              Your Safety, Our Priority
            </h2>
            <p className="text-center text-xl text-gray-300 mb-16 font-semibold">
              Enterprise-grade security protecting you
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: '🛡', title: 'Verified Professionals', desc: 'Background checks & skill verification on all' },
                { icon: '💳', title: 'Secure Payments', desc: 'PCI-DSS compliant. Your data always protected' },
                { icon: '📋', title: 'Insurance Covered', desc: 'All professionals carry liability insurance' },
                { icon: '✓', title: 'Satisfaction Guarantee', desc: 'Not satisfied? We redo the work. No questions' },
              ].map((item, idx) => (
                <div key={idx} className="text-center bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 border border-primary/50 backdrop-blur-sm hover:border-primary hover:shadow-2xl transition-all">
                  <div className="text-6xl mb-4 inline-block hover:scale-125 transition-transform">{item.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 hover:text-yellow-300 transition">{item.title}</h3>
                  <p className="text-gray-300 font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== FINAL CTA ========== */}
        <section className="py-24 px-4 md:px-8 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
          <div className="max-w-5xl mx-auto text-center">
              <div className="bg-gradient-to-r from-primary via-accent to-secondary rounded-3xl p-16 md:p-20 shadow-2xl border-2 border-primary/80 relative overflow-hidden group morph3d">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-x-full group-hover:translate-x-full transform pointer-events-none"></div>
              
              <div className="relative z-10">
                <h2 className="text-5xl md:text-6xl font-black mb-6 text-white float3d">
                  Ready to Book a <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-secondary">Professional?</span>
                </h2>
                <p className="text-xl text-white mb-12 font-semibold">
                  Join 150,000+ satisfied customers. Book your first service now and save up to 20%.
                </p>
                <Button onClick={() => navigate('/services')} className="px-16 py-5 text-xl font-bold bg-white text-primary rounded-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 shadow-xl">
                  🚀 Start Booking Now
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        /* Blob Animation */
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }

        /* Stagger delays */
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }

        /* ========== 3d ANIMATIONS ========== */

        /* 3D Rotate */
        @keyframes rotate3d {
          0% { transform: perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          100% { transform: perspective(1000px) rotateX(360deg) rotateY(360deg) rotateZ(360deg); }
        }
        .rotate3d {
          animation: rotate3d 8s linear infinite;
          transform-style: preserve-3d;
        }

        /* 3D Flip Y */
        @keyframes flipY3d {
          0%, 100% { transform: perspective(1000px) rotateY(0deg); }
          50% { transform: perspective(1000px) rotateY(360deg); }
        }
        .flip3d {
          animation: flipY3d 4s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        /* 3D Tilt & Float */
        @keyframes float3d {
          0%, 100% { transform: perspective(1200px) translateZ(0px) rotateX(0deg) rotateY(0deg); }
          25% { transform: perspective(1200px) translateZ(30px) rotateX(5deg) rotateY(-5deg); }
          50% { transform: perspective(1200px) translateZ(50px) rotateX(-3deg) rotateY(5deg); }
          75% { transform: perspective(1200px) translateZ(30px) rotateX(5deg) rotateY(-3deg); }
        }
        .float3d {
          animation: float3d 6s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        /* 3D Pulse */
        @keyframes pulse3d {
          0%, 100% { transform: perspective(1000px) scale(1) translateZ(0px); }
          50% { transform: perspective(1000px) scale(1.15) translateZ(20px); }
        }
        .pulse3d {
          animation: pulse3d 2.5s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        /* 3D Pop-In */
        @keyframes pop3d {
          0% { transform: perspective(1000px) scale(0.3) translateZ(-50px) rotateX(90deg); opacity: 0; }
          50% { transform: perspective(1000px) scale(1.1) translateZ(10px); }
          100% { transform: perspective(1000px) scale(1) translateZ(0px) rotateX(0deg); opacity: 1; }
        }
        .pop3d {
          animation: pop3d 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
          transform-style: preserve-3d;
        }

        /* 3D Card Tilt */
        @keyframes card3d {
          0%, 100% { transform: perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px); }
          25% { transform: perspective(1000px) rotateX(5deg) rotateY(10deg) translateZ(15px); }
          50% { transform: perspective(1000px) rotateX(-5deg) rotateY(-10deg) translateZ(20px); }
          75% { transform: perspective(1000px) rotateX(3deg) rotateY(5deg) translateZ(15px); }
        }
        .card3d {
          animation: card3d 5s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        /* 3D Spin X */
        @keyframes spinX3d {
          0%, 100% { transform: perspective(1200px) rotateX(0deg); }
          50% { transform: perspective(1200px) rotateX(360deg); }
        }
        .spinX3d {
          animation: spinX3d 3s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        /* 3D Spin Y */
        @keyframes spinY3d {
          0%, 100% { transform: perspective(1200px) rotateY(0deg); }
          50% { transform: perspective(1200px) rotateY(360deg); }
        }
        .spinY3d {
          animation: spinY3d 4s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        /* 3D Spin Z */
        @keyframes spinZ3d {
          0%, 100% { transform: perspective(1200px) rotateZ(0deg); }
          100% { transform: perspective(1200px) rotateZ(360deg); }
        }
        .spinZ3d {
          animation: spinZ3d 5s linear infinite;
          transform-style: preserve-3d;
        }

        /* 3D Bounce */
        @keyframes bounce3d {
          0%, 100% { transform: perspective(1000px) translateY(0px) translateZ(0px) scaleY(1); }
          25% { transform: perspective(1000px) translateY(-30px) translateZ(20px) scaleY(0.95); }
          50% { transform: perspective(1000px) translateY(-50px) translateZ(40px) scaleY(0.9); }
          75% { transform: perspective(1000px) translateY(-20px) translateZ(15px) scaleY(0.97); }
        }
        .bounce3d {
          animation: bounce3d 1.5s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        /* 3D Flip Corners */
        @keyframes flipCorner3d {
          0%, 100% { transform: perspective(1000px) rotateX(0deg) rotateY(0deg); }
          50% { transform: perspective(1000px) rotateX(25deg) rotateY(25deg); }
        }
        .flipCorner3d {
          animation: flipCorner3d 3.5s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        /* 3D Morph */
        @keyframes morph3d {
          0%, 100% { transform: perspective(1200px) scale(1) rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          25% { transform: perspective(1200px) scale(1.1) rotateX(15deg) rotateY(15deg) rotateZ(5deg); }
          50% { transform: perspective(1200px) scale(0.95) rotateX(-15deg) rotateY(-15deg) rotateZ(-5deg); }
          75% { transform: perspective(1200px) scale(1.05) rotateX(10deg) rotateY(-10deg) rotateZ(8deg); }
        }
        .morph3d {
          animation: morph3d 4s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        /* 3D Tilt On Hover */
        .group:hover .rotate3d {
          animation-duration: 2s;
        }

        /* Stagger Animation Classes */
        .stagger1 { animation-delay: 0.1s; }
        .stagger2 { animation-delay: 0.2s; }
        .stagger3 { animation-delay: 0.3s; }
        .stagger4 { animation-delay: 0.4s; }
        .stagger5 { animation-delay: 0.5s; }
        .stagger6 { animation-delay: 0.6s; }
        .stagger7 { animation-delay: 0.7s; }
        .stagger8 { animation-delay: 0.8s; }
      `}</style>
      <Footer />
    </MainLayout>
  );
}

