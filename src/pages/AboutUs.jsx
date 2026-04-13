import { useState, useEffect } from 'react';
import { MainLayout } from '../layouts/MainLayout';

// Animated Counter Component
function AnimatedCounter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);
    const counter = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(counter);
  }, [target, duration]);

  return <span>{count}</span>;
}

// Floating Animation Component
function FloatingCard({ children, delay = 0 }) {
  return (
    <div
      style={{
        animation: `float 3s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        '@keyframes float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        }
      }}
    >
      {children}
    </div>
  );
}

export default function AboutUs() {
  const [activeTab, setActiveTab] = useState('mission');
  const [hoveredValue, setHoveredValue] = useState(null);
  const [selectedTestimonial, setSelectedTestimonial] = useState(0);

  const values = [
    {
      icon: '🎯',
      title: 'Quality First',
      description: 'We ensure every service is delivered with excellence and professionalism'
    },
    {
      icon: '🤝',
      title: 'Trust & Transparency',
      description: 'Complete transparency in pricing, timing, and service delivery'
    },
    {
      icon: '⚡',
      title: 'Speed & Reliability',
      description: 'Fast response times with 100% verified and background-checked workers'
    },
    {
      icon: '💎',
      title: 'Customer Satisfaction',
      description: 'Your satisfaction is our priority with guaranteed service quality'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers', icon: '😊' },
    { number: '10K+', label: 'Skilled Professionals', icon: '🔧' },
    { number: '99.8%', label: 'On-Time Delivery', icon: '⏱️' },
    { number: '4.9★', label: 'Average Rating', icon: '⭐' }
  ];

  const testimonials = [
    {
      name: 'Sanjay Verma',
      role: 'Homeowner, Delhi',
      avatar: '👨‍💼',
      text: 'HomeHero transformed my home maintenance experience. Professional, punctual, and affordable!',
      rating: 5,
      date: '2 weeks ago'
    },
    {
      name: 'Ananya Patel',
      role: 'Homeowner, Mumbai',
      avatar: '👩‍💼',
      text: 'The quality of service is exceptional. Best home services platform I\'ve used!',
      rating: 5,
      date: '1 month ago'
    },
    {
      name: 'Rahul Singh',
      role: 'Professional Partner',
      avatar: '👨‍🔧',
      text: 'HomeHero gives me steady work and fair compensation. Highly recommend to other professionals!',
      rating: 5,
      date: '3 weeks ago'
    },
    {
      name: 'Priya Desai',
      role: 'Homeowner, Bangalore',
      avatar: '👩‍💻',
      text: 'Consistent quality and excellent customer support. Worth every penny!',
      rating: 5,
      date: '1 week ago'
    }
  ];

  const achievements = [
    { icon: '🏆', title: 'Best Service Platform', year: '2024' },
    { icon: '⭐', title: '4.9★ User Rating', year: 'Ongoing' },
    { icon: '🌍', title: 'Pan-India Operation', year: '2024' },
    { icon: '💼', title: 'ISO Certified', year: '2023' }
  ];

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black">
        {/* Background Orbs */}
        <div className="fixed inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse" style={{animationDelay: '0s'}}></div>
          <div className="absolute bottom-32 right-10 w-72 h-72 bg-accent/30 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse" style={{animationDelay: '4s'}}></div>
        </div>

        {/* Grid Overlay */}
        <div className="fixed inset-0 z-0 opacity-[0.02]" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width=%2250%22 height=%2250%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Crect width=%2250%22 height=%2250%22 fill=%22%23fff%22 opacity=%220%22/%3E%3Cpath d=%22M0 0h50M0 50v-50M50 50h-50M50 0v50%22 stroke=%22%23fff%22 stroke-width=%220.1%22/%3E%3C/svg%3E")', backgroundSize: '50px 50px'}}></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20">
          {/* Header */}
          <div className="text-center mb-20 animate-slideInUp">
            <h1 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary mb-6">
              About HomeHero
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Revolutionizing home services with trust, quality, and innovation
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20 animate-slideInUp" style={{animationDelay: '0.1s'}}>
            {stats.map((stat, i) => (
              <div
                key={i}
                className="group backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-6 text-center hover:scale-110 transition-all duration-300 cursor-pointer"
                style={{
                  perspective: '1000px',
                  transform: 'translateZ(0)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'rotateX(5deg) rotateY(-5deg) translateZ(20px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'rotateX(0) rotateY(0) translateZ(0)';
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-transparent to-accent/0 group-hover:from-primary/10 group-hover:to-accent/10 rounded-2xl transition-all duration-300"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-2 group-hover:scale-125 transition-transform duration-300 inline-block">{stat.icon}</div>
                  <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
                    {typeof stat.number === 'number' ? <AnimatedCounter target={stat.number} /> : stat.number}
                  </div>
                  <div className="text-gray-300 font-semibold text-sm">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="mb-20 animate-slideInUp" style={{animationDelay: '0.2s'}}>
            <div className="flex gap-3 mb-8 border-b border-white/10 pb-4">
              <button
                onClick={() => setActiveTab('mission')}
                className={`px-6 py-3 font-bold text-lg transition-all ${
                  activeTab === 'mission'
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent border-b-2 border-primary'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                🎯 Our Mission
              </button>
              <button
                onClick={() => setActiveTab('vision')}
                className={`px-6 py-3 font-bold text-lg transition-all ${
                  activeTab === 'vision'
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent border-b-2 border-primary'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                🚀 Our Vision
              </button>
              <button
                onClick={() => setActiveTab('story')}
                className={`px-6 py-3 font-bold text-lg transition-all ${
                  activeTab === 'story'
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent border-b-2 border-primary'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                📖 Our Story
              </button>
            </div>

            <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-8 md:p-12">
              {activeTab === 'mission' && (
                <div className="animate-fadeIn">
                  <h2 className="text-4xl font-black text-white mb-6">Our Mission</h2>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    At HomeHero, our mission is to transform the home services industry by making quality, reliable, and affordable services accessible to everyone. We connect trusted professionals with homeowners, ensuring every project is completed with excellence and care. We believe in building long-term relationships based on trust, transparency, and exceptional customer service.
                  </p>
                </div>
              )}

              {activeTab === 'vision' && (
                <div className="animate-fadeIn">
                  <h2 className="text-4xl font-black text-white mb-6">Our Vision</h2>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    We envision a world where every household has easy access to trusted home services professionals. By leveraging technology and innovation, we aim to become the most preferred platform for home services, setting industry standards for quality, safety, and customer satisfaction. Our goal is to empower millions of skilled professionals and give them opportunities to grow their businesses.
                  </p>
                </div>
              )}

              {activeTab === 'story' && (
                <div className="animate-fadeIn">
                  <h2 className="text-4xl font-black text-white mb-6">Our Story</h2>
                  <p className="text-lg text-gray-300 leading-relaxed mb-4">
                    HomeHero was founded in 2020 with a simple idea: finding a reliable plumber, electrician, or cleaner shouldn't be a hassle. What started as a small startup has grown into a thriving platform serving over 50,000 customers across the country.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    Today, we're proud to work with 10,000+ verified professionals and maintain a 4.9★ average rating. Our success is built on the trust of our customers and the dedication of our professional partners. We're committed to continuously innovating and improving our services to better serve our community.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-20 animate-slideInUp" style={{animationDelay: '0.3s'}}>
            <h2 className="text-5xl font-black text-white text-center mb-12">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, i) => (
                <div
                  key={i}
                  className="group backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-8 cursor-pointer relative overflow-hidden transition-all duration-300"
                  style={{
                    perspective: '1000px',
                    transform: hoveredValue === i ? 'rotateY(10deg) rotateX(-5deg)' : 'rotateY(0) rotateX(0)',
                    transformStyle: 'preserve-3d'
                  }}
                  onMouseEnter={() => setHoveredValue(i)}
                  onMouseLeave={() => setHoveredValue(null)}
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-300"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <div className="text-5xl mb-4 group-hover:scale-150 group-hover:rotate-6 transition-all duration-300 inline-block">{value.icon}</div>
                    <h3 className="text-2xl font-black text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all">{value.title}</h3>
                    <p className="text-gray-400 group-hover:text-gray-200 transition-colors">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Section */}
          <div className="mb-20 animate-slideInUp" style={{animationDelay: '0.4s'}}>
            <h2 className="text-5xl font-black text-white text-center mb-12">Awards & Recognition</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, i) => (
                <div
                  key={i}
                  className="group backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-8 text-center cursor-pointer relative overflow-hidden hover:border-primary/50 transition-all"
                  style={{
                    perspective: '1000px',
                    transform: hoveredValue === `ach-${i}` ? 'rotateY(360deg)' : 'rotateY(0)',
                    transformStyle: 'preserve-3d',
                    transition: 'transform 0.6s ease-out'
                  }}
                  onMouseEnter={() => setHoveredValue(`ach-${i}`)}
                  onMouseLeave={() => setHoveredValue(null)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">{achievement.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all">{achievement.title}</h3>
                    <p className="text-primary font-bold text-sm">{achievement.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="mb-20 animate-slideInUp" style={{animationDelay: '0.45s'}}>
            <h2 className="text-5xl font-black text-white text-center mb-12">Customer Success Stories</h2>
            <div className="max-w-4xl mx-auto">
              {/* Testimonial Card with 3D Flip */}
              <div
                className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-8 md:p-12 relative overflow-hidden"
                style={{
                  perspective: '1000px',
                  transform: 'rotateX(0deg)',
                  transformStyle: 'preserve-3d'
                }}
              >
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl opacity-50"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-5xl">{testimonials[selectedTestimonial].avatar}</span>
                    <div>
                      <h3 className="text-xl font-bold text-white">{testimonials[selectedTestimonial].name}</h3>
                      <p className="text-gray-400 text-sm">{testimonials[selectedTestimonial].role}</p>
                      <p className="text-gray-500 text-xs">{testimonials[selectedTestimonial].date}</p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonials[selectedTestimonial].rating)].map((_, i) => (
                      <span key={i} className="text-2xl animate-bounce" style={{animationDelay: `${i * 0.1}s`}}>⭐</span>
                    ))}
                  </div>

                  <p className="text-lg text-gray-300 italic mb-8">{testimonials[selectedTestimonial].text}</p>

                  {/* Testimonial Navigation */}
                  <div className="flex gap-4 justify-center items-center">
                    <button
                      onClick={() => setSelectedTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                      className="px-4 py-2 bg-primary/20 hover:bg-primary/40 text-primary font-bold rounded-lg transition-all transform hover:scale-110"
                    >
                      ← Previous
                    </button>

                    <div className="flex gap-2">
                      {testimonials.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedTestimonial(i)}
                          className={`w-3 h-3 rounded-full transition-all ${
                            selectedTestimonial === i
                              ? 'bg-primary w-8'
                              : 'bg-white/30 hover:bg-white/50'
                          }`}
                        ></button>
                      ))}
                    </div>

                    <button
                      onClick={() => setSelectedTestimonial((prev) => (prev + 1) % testimonials.length)}
                      className="px-4 py-2 bg-primary/20 hover:bg-primary/40 text-primary font-bold rounded-lg transition-all transform hover:scale-110"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-12 text-center animate-slideInUp relative overflow-hidden group" style={{animationDelay: '0.5s'}}>
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <h2 className="text-4xl font-black text-white mb-6 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all">Ready to Join the HomeHero Community?</h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Whether you're looking for services or want to become a professional partner, HomeHero has opportunities for you.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button onClick={() => window.location.href = '/services'} className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-primary/50 transform hover:scale-110 transition-all active:scale-95 relative overflow-hidden group/btn">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-white/30 to-accent/0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-500"></div>
                  <span className="relative">Book a Service →</span>
                </button>
                <button onClick={() => window.location.href = '/contact'} className="px-8 py-4 bg-white/10 border border-white/30 text-white font-bold rounded-xl hover:bg-white/20 hover:border-primary/50 transition-all transform hover:scale-105">
                  Get in Touch
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
