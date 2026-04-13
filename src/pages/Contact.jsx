import { useState, useRef } from 'react';
import { MainLayout } from '../layouts/MainLayout';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [hoveredContact, setHoveredContact] = useState(null);
  const [hoveredMethod, setHoveredMethod] = useState(null);
  const formRef = useRef(null);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!validateEmail(formData.email)) newErrors.email = 'Valid email is required';
    if (formData.phone && !/^[0-9\-\+\s]{10,}$/.test(formData.phone)) newErrors.phone = 'Valid phone number required';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      
      // Simulate API call with success animation
      setTimeout(() => {
        setSubmitted(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
        setLoading(false);
        
        // Reset success message after 5 seconds
        setTimeout(() => setSubmitted(false), 5000);
      }, 1500);
    } else {
      setErrors(newErrors);
    }
  };

  const contactInfo = [
    {
      icon: '📞',
      title: 'Phone',
      value: '+91-1800-HOMEHERO (4663437)',
      desc: 'Available 24/7 for support'
    },
    {
      icon: '📧',
      title: 'Email',
      value: 'support@homehero.com',
      desc: 'We respond within 2 hours'
    },
    {
      icon: '📍',
      title: 'Office',
      value: 'New Delhi, India',
      desc: 'Expanding to all major cities'
    },
    {
      icon: '⏰',
      title: 'Hours',
      value: '24/7 Service Available',
      desc: 'Always here when you need us'
    }
  ];

  const trustBadges = [
    { icon: '🔒', label: 'GDPR Compliant', badge: 'ISO 27001' },
    { icon: '✓', label: '100% Verified', badge: 'Background Checked' },
    { icon: '⭐', label: '4.9★ Rated', badge: '50K+ Reviews' },
    { icon: '🛡️', label: 'Money-back', badge: 'Guarantee' }
  ];

  const responseMetrics = [
    { time: '2 hrs', label: 'Avg Response Time', emoji: '⚡' },
    { time: '99.8%', label: 'On-time Service', emoji: '✓' },
    { time: '24/7', label: 'Support Hours', emoji: '🕐' },
    { time: '100%', label: 'Satisfaction', emoji: '😊' }
  ];

  const faqs = [
    {
      q: 'How do I book a service?',
      a: 'Visit our Services page, select the service, choose your preferred time slot, and complete the booking. Our verified professional will arrive on time.'
    },
    {
      q: 'How are your professionals verified?',
      a: 'All our professionals undergo background verification, skill assessment, and customer reviews to ensure quality and safety.'
    },
    {
      q: 'What if I\'m not satisfied?',
      a: 'We offer a satisfaction guarantee. If you\'re not happy with the service, we\'ll resolve it promptly or provide a full refund.'
    },
    {
      q: 'Can I reschedule my booking?',
      a: 'Yes, you can reschedule up to 2 hours before your scheduled service time through your profile.'
    }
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
              Get in Touch
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 animate-slideInUp" style={{animationDelay: '0.1s'}}>
            {contactInfo.map((info, i) => (
              <div
                key={i}
                className="group backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-8 cursor-pointer relative overflow-hidden transition-all duration-300"
                style={{
                  perspective: '1000px',
                  transform: hoveredContact === i ? 'rotateX(-10deg) rotateY(15deg) scale(1.05)' : 'rotateX(0) rotateY(0)',
                  transformStyle: 'preserve-3d'
                }}
                onMouseEnter={() => setHoveredContact(i)}
                onMouseLeave={() => setHoveredContact(null)}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="text-6xl mb-4 group-hover:scale-150 group-hover:-rotate-12 transition-all duration-300 inline-block">{info.icon}</div>
                  <h3 className="text-xl font-black text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all">{info.title}</h3>
                  <p className="text-primary font-bold mb-2 group-hover:text-accent transition-colors">{info.value}</p>
                  <p className="text-gray-400 text-sm group-hover:text-gray-200 transition-colors">{info.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20 animate-slideInUp" style={{animationDelay: '0.2s'}}>
            {/* Form */}
            <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-8 md:p-12 relative overflow-hidden group">
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <h2 className="text-3xl font-black text-white mb-8">Send us a Message</h2>
                
                {submitted && (
                  <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-xl animate-pulse">
                    <p className="text-green-400 font-bold flex items-center gap-2">
                      <span className="text-2xl">✓</span>
                      Message sent successfully! We'll get back to you soon.
                    </p>
                  </div>
                )}

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name Field */}
                    <div className="group/field">
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Full Name</label>
                      <div className="relative">
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your name"
                          className={`w-full px-4 py-3 bg-slate-800/30 backdrop-blur-sm border-2 rounded-xl text-white placeholder-gray-600 focus:outline-none transition-all duration-300 ${
                            errors.name 
                              ? 'border-red-500/50 bg-red-500/5' 
                              : formData.name
                              ? 'border-green-500/50 bg-green-500/5'
                              : 'border-white/10 focus:border-primary/50'
                          }`}
                        />
                        {formData.name && !errors.name && <span className="absolute right-3 top-3 text-green-400 text-lg">✓</span>}
                        {errors.name && <span className="absolute right-3 top-3 text-red-400 text-lg">✕</span>}
                      </div>
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>

                    {/* Email Field */}
                    <div className="group/field">
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Email</label>
                      <div className="relative">
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your@email.com"
                          className={`w-full px-4 py-3 bg-slate-800/30 backdrop-blur-sm border-2 rounded-xl text-white placeholder-gray-600 focus:outline-none transition-all duration-300 ${
                            errors.email 
                              ? 'border-red-500/50 bg-red-500/5' 
                              : formData.email && validateEmail(formData.email)
                              ? 'border-green-500/50 bg-green-500/5'
                              : 'border-white/10 focus:border-primary/50'
                          }`}
                        />
                        {formData.email && validateEmail(formData.email) && !errors.email && <span className="absolute right-3 top-3 text-green-400 text-lg">✓</span>}
                        {errors.email && <span className="absolute right-3 top-3 text-red-400 text-lg">✕</span>}
                      </div>
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Phone Field */}
                  <div className="group/field">
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Phone Number (Optional)</label>
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className={`w-full px-4 py-3 bg-slate-800/30 backdrop-blur-sm border-2 rounded-xl text-white placeholder-gray-600 focus:outline-none transition-all duration-300 ${
                          errors.phone 
                            ? 'border-red-500/50 bg-red-500/5' 
                            : formData.phone && /^[0-9\-\+\s]{10,}$/.test(formData.phone)
                            ? 'border-green-500/50 bg-green-500/5'
                            : 'border-white/10 focus:border-primary/50'
                        }`}
                      />
                      {formData.phone && /^[0-9\-\+\s]{10,}$/.test(formData.phone) && !errors.phone && <span className="absolute right-3 top-3 text-green-400 text-lg">✓</span>}
                      {errors.phone && <span className="absolute right-3 top-3 text-red-400 text-lg">✕</span>}
                    </div>
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  {/* Subject Field */}
                  <div className="group/field">
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Subject</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="How can we help?"
                        className={`w-full px-4 py-3 bg-slate-800/30 backdrop-blur-sm border-2 rounded-xl text-white placeholder-gray-600 focus:outline-none transition-all duration-300 ${
                          errors.subject 
                            ? 'border-red-500/50 bg-red-500/5' 
                            : formData.subject
                            ? 'border-green-500/50 bg-green-500/5'
                            : 'border-white/10 focus:border-primary/50'
                        }`}
                      />
                      {formData.subject && !errors.subject && <span className="absolute right-3 top-3 text-green-400 text-lg">✓</span>}
                      {errors.subject && <span className="absolute right-3 top-3 text-red-400 text-lg">✕</span>}
                    </div>
                    {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject}</p>}
                  </div>

                  {/* Message Field */}
                  <div className="group/field">
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Message</label>
                    <div className="relative">
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us more about your inquiry..."
                        rows="5"
                        className={`w-full px-4 py-3 bg-slate-800/30 backdrop-blur-sm border-2 rounded-xl text-white placeholder-gray-600 focus:outline-none transition-all duration-300 resize-none ${
                          errors.message 
                            ? 'border-red-500/50 bg-red-500/5' 
                            : formData.message
                            ? 'border-green-500/50 bg-green-500/5'
                            : 'border-white/10 focus:border-primary/50'
                        }`}
                      ></textarea>
                      {formData.message && !errors.message && <span className="absolute right-3 bottom-3 text-green-400 text-lg">✓</span>}
                      {errors.message && <span className="absolute right-3 bottom-3 text-red-400 text-lg">✕</span>}
                    </div>
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-primary via-accent to-primary text-white font-bold rounded-xl transition-all hover:shadow-2xl hover:shadow-primary/50 disabled:opacity-50 transform hover:scale-105 active:scale-95 relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                    <span className="relative flex items-center justify-center gap-2">
                      {loading ? '🔄 Sending...' : '📤 Send Message'}
                    </span>
                  </button>
                </form>
              </div>
            </div>

            {/* Support Channels */}
            <div className="space-y-6">
              <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-8">
                <h3 className="text-2xl font-black text-white mb-6">Other Ways to Reach Us</h3>
                
                <div className="space-y-4">
                  {[
                    { href: '/chat-support', icon: '💬', title: 'Live Chat', desc: 'Chat with our support team anytime' },
                    { href: 'tel:+911800HOMEHERO', icon: '☎️', title: 'Call Us', desc: '+91-1800-HOMEHERO (24/7)' },
                    { href: 'mailto:support@homehero.com', icon: '📬', title: 'Email', desc: 'support@homehero.com' }
                  ].map((method, i) => (
                    <a
                      key={i}
                      href={method.href}
                      className="group flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all cursor-pointer relative overflow-hidden"
                      style={{
                        perspective: '1000px',
                        transform: hoveredMethod === i ? 'rotateY(5deg) translateX(10px)' : 'rotateY(0)',
                        transformStyle: 'preserve-3d'
                      }}
                      onMouseEnter={() => setHoveredMethod(i)}
                      onMouseLeave={() => setHoveredMethod(null)}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <span className="text-3xl group-hover:scale-125 transition-transform duration-300 relative z-10">{method.icon}</span>
                      <div className="relative z-10">
                        <p className="font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all">{method.title}</p>
                        <p className="text-gray-400 text-sm group-hover:text-gray-200 transition-colors">{method.desc}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-8">
                <h3 className="text-2xl font-black text-white mb-6">Follow Us</h3>
                
                <div className="grid grid-cols-4 gap-3">
                  {['f', '𝕏', '📷', 'in'].map((social, i) => (
                    <a key={i} href="#" className="group p-4 bg-white/10 hover:bg-white/20 rounded-xl text-center transition-all hover:scale-110 transform" style={{perspective: '1000px', transform: hoveredMethod === `social-${i}` ? 'rotateY(20deg) rotateX(-10deg)' : 'rotateY(0)'}}>
                      <span className="text-3xl group-hover:animate-bounce inline-block">{social}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-20 animate-slideInUp" style={{animationDelay: '0.3s'}}>
            <h2 className="text-5xl font-black text-white text-center mb-12">Frequently Asked Questions</h2>
            
            <div className="space-y-4 max-w-3xl mx-auto">
              {faqs.map((faq, i) => (
                <details 
                  key={i} 
                  className="group backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-xl overflow-hidden hover:border-primary/50 transition-all cursor-pointer hover:shadow-2xl hover:shadow-primary/20"
                  style={{perspective: '1000px'}}
                >
                  <summary className="p-6 font-bold text-white text-lg flex items-center justify-between relative z-10 group-open:bg-gradient-to-r group-open:from-primary/10 group-open:to-accent/10 transition-all">
                    <span className="group-open:text-transparent group-open:bg-clip-text group-open:bg-gradient-to-r group-open:from-primary group-open:to-accent transition-all">{faq.q}</span>
                    <span className="text-2xl group-open:rotate-180 transition-transform duration-300 group-open:text-primary">▼</span>
                  </summary>
                  <div className="px-6 pb-6 text-gray-300 border-t border-white/10 bg-gradient-to-r from-primary/5 to-accent/5 group-open:text-gray-200 transition-colors animate-slideInUp">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Trust Badges Section */}
          <div className="mb-20 animate-slideInUp" style={{animationDelay: '0.34s'}}>
            <h2 className="text-5xl font-black text-white text-center mb-12">Why Trust HomeHero?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {trustBadges.map((badge, i) => (
                <div
                  key={i}
                  className="group backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-8 text-center cursor-pointer relative overflow-hidden hover:border-primary/50 transition-all"
                  style={{
                    perspective: '1000px',
                    transform: hoveredMethod === `badge-${i}` ? 'rotateX(5deg) rotateY(-10deg) scale(1.05)' : 'rotateX(0) rotateY(0)',
                    transformStyle: 'preserve-3d',
                    transition: 'transform 0.3s ease-out'
                  }}
                  onMouseEnter={() => setHoveredMethod(`badge-${i}`)}
                  onMouseLeave={() => setHoveredMethod(null)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <div className="text-5xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 inline-block">{badge.icon}</div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all">{badge.label}</h3>
                    <p className="text-primary font-bold text-sm">{badge.badge}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Response Metrics Section */}
          <div className="mb-20 animate-slideInUp" style={{animationDelay: '0.37s'}}>
            <h2 className="text-5xl font-black text-white text-center mb-12">Our Performance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {responseMetrics.map((metric, i) => (
                <div
                  key={i}
                  className="group backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-2xl p-8 text-center cursor-pointer relative overflow-hidden hover:border-accent/50 transition-all"
                  style={{
                    perspective: '1000px',
                    transform: hoveredMethod === `metric-${i}` ? 'scale(1.1) rotateZ(5deg)' : 'scale(1) rotateZ(0)',
                    transformStyle: 'preserve-3d'
                  }}
                  onMouseEnter={() => setHoveredMethod(`metric-${i}`)}
                  onMouseLeave={() => setHoveredMethod(null)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <div className="text-5xl mb-3 group-hover:scale-150 group-hover:animate-bounce transition-all duration-300 inline-block">{metric.emoji}</div>
                    <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">{metric.time}</div>
                    <p className="text-gray-400 font-semibold text-sm">{metric.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-12 text-center animate-slideInUp relative overflow-hidden group" style={{animationDelay: '0.4s', perspective: '1000px'}}>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <h2 className="text-4xl font-black text-white mb-6 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all">Ready to Experience Premium Services?</h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto group-hover:text-gray-200 transition-colors">
                Join thousands of satisfied customers and book your first service today.
              </p>
              <button onClick={() => window.location.href = '/services'} className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-primary/50 transform hover:scale-110 transition-all active:scale-95 relative overflow-hidden group/btn">
                <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-white/30 to-accent/0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-500"></div>
                <span className="relative inline-flex items-center gap-2">
                  Book Now →
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
