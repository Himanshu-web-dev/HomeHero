import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { Button } from '../components/common/Button';
import { Link } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Basic, 2: Role, 3: Worker Details, 4: OTP
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '', // 'user' or 'worker'
    skills: [],
    experience: '',
    priceRange: '',
    otp: '',
  });

  const [errors, setErrors] = useState({});
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [focusedField, setFocusedField] = useState(null);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Calculate password strength
    if (name === 'password') {
      let strength = 0;
      if (value.length >= 6) strength++;
      if (value.length >= 10) strength++;
      if (/[A-Z]/.test(value)) strength++;
      if (/[0-9]/.test(value)) strength++;
      if (/[^A-Za-z0-9]/.test(value)) strength++;
      setPasswordStrength(strength);
    }
  };

  const handleSkillToggle = (skill) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  // Step 1: Validate Basic Details
  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (formData.fullName.trim().length < 3) newErrors.fullName = 'Full name must be at least 3 characters';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!/^[0-9]{10}$/.test(formData.phone)) newErrors.phone = 'Phone must be 10 digits';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) newErrors.email = 'Enter a valid email';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (passwordStrength < 3) newErrors.password = 'Password should be stronger (use uppercase, numbers, special chars)';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Step 2: Role selection
  const handleRoleSelect = (role) => {
    setFormData(prev => ({
      ...prev,
      role
    }));
    if (role === 'user') {
      // Skip worker details, go to OTP
      handleSendOTP();
    } else {
      // Go to worker details
      setStep(3);
    }
  };

  // Step 3: Validate Worker Details
  const validateStep3 = () => {
    const newErrors = {};
    if (formData.skills.length === 0) newErrors.skills = 'Select at least one skill';
    if (!formData.experience) newErrors.experience = 'Experience is required';
    if (!formData.priceRange) newErrors.priceRange = 'Price range is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Send OTP
  const handleSendOTP = async () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 3 && !validateStep3()) return;

    setLoading(true);
    // Simulate OTP sending
    setTimeout(() => {
      setOtpSent(true);
      setStep(4);
      setLoading(false);
    }, 1000);
  };

  // Verify OTP and Complete Signup
  const handleVerifyOTP = async () => {
    if (!formData.otp || formData.otp.length !== 6) {
      setErrors({ otp: 'Please enter a valid 6-digit OTP' });
      return;
    }

    setLoading(true);
    // Simulate OTP verification
    setTimeout(() => {
      // Simulate account creation
      const userData = {
        name: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        role: formData.role,
        ...(formData.role === 'worker' && {
          skills: formData.skills,
          experience: formData.experience,
          priceRange: formData.priceRange
        })
      };

      // Store in localStorage (in real app, call API)
      localStorage.setItem('userProfile', JSON.stringify(userData));
      localStorage.setItem('isLoggedIn', 'true');

      setLoading(false);
      
      // Redirect based on role
      if (formData.role === 'user') {
        navigate('/');
      } else {
        navigate('/worker-dashboard');
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      {/* Animated Background Orbs - Premium */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Main Orbs */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/40 rounded-full blur-3xl opacity-70 animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent/30 rounded-full blur-3xl opacity-60 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/3 right-0 w-72 h-72 bg-primary/15 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl opacity-40"></div>
        
        {/* Additional Accent Orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute top-10 right-1/3 w-48 h-48 bg-primary/20 rounded-full blur-2xl opacity-30"></div>
      </div>

      {/* Floating Grid Background */}
      <div className="fixed inset-0 -z-10 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>
      
      {/* Decorative Top Line */}
      <div className="fixed top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent -z-5"></div>

      {/* Main Container */}
      <div className="flex items-center justify-center min-h-screen p-4 md:p-6">
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Left Panel - Features & Benefits */}
          <div className="hidden lg:flex flex-col justify-center items-start space-y-8 animate-slideInUp">
            {/* Feature 1 */}
            <div className="flex gap-6 group cursor-pointer hover:scale-105 transition-all duration-300 p-4 rounded-2xl hover:bg-white/5 hover:backdrop-blur-sm">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 group-hover:from-primary/50 group-hover:to-accent/50 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/30">
                  <span className="text-3xl">⚡</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-black text-white mb-2">Quick Setup</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Get started in minutes with our streamlined signup process. No hidden steps, just straightforward setup.</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex gap-6 group cursor-pointer hover:scale-105 transition-all duration-300 p-4 rounded-2xl hover:bg-white/5 hover:backdrop-blur-sm">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 group-hover:from-primary/50 group-hover:to-accent/50 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/30">
                  <span className="text-3xl">💰</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-black text-white mb-2">Earn Instantly</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Start accepting jobs and earning money within hours of joining. Get paid directly to your account.</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex gap-6 group cursor-pointer hover:scale-105 transition-all duration-300 p-4 rounded-2xl hover:bg-white/5 hover:backdrop-blur-sm">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 group-hover:from-primary/50 group-hover:to-accent/50 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/30">
                  <span className="text-3xl">🛡️</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-black text-white mb-2">Safe & Secure</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Your data is protected with enterprise-grade security. Trust HomeHero with your professional life.</p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex gap-6 group cursor-pointer hover:scale-105 transition-all duration-300 p-4 rounded-2xl hover:bg-white/5 hover:backdrop-blur-sm">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 group-hover:from-primary/50 group-hover:to-accent/50 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/30">
                  <span className="text-3xl">⭐</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-black text-white mb-2">Build Reputation</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Grow your 5-star rating and build a loyal customer base. Your reputation is your success.</p>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 pt-8 border-t border-white/10 w-full">
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 bg-gradient-to-br from-white/10 to-white/5 rounded-xl border border-white/20 hover:border-primary/50 transition-all hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/20 cursor-pointer group">
                  <p className="text-2xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:scale-110 transition-transform">50K+</p>
                  <p className="text-xs text-gray-400 font-semibold mt-1">Active Users</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-white/10 to-white/5 rounded-xl border border-white/20 hover:border-primary/50 transition-all hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/20 cursor-pointer group">
                  <p className="text-2xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:scale-110 transition-transform">4.9★</p>
                  <p className="text-xs text-gray-400 font-semibold mt-1">Avg Rating</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-white/10 to-white/5 rounded-xl border border-white/20 hover:border-primary/50 transition-all hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/20 cursor-pointer group">
                  <p className="text-2xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:scale-110 transition-transform">100%</p>
                  <p className="text-xs text-gray-400 font-semibold mt-1">Verified</p>
                </div>
              </div>
            </div>

            {/* Testimonial */}
            <div className="w-full bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-white/20 rounded-2xl p-6 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">⭐</span>
                <span className="text-lg">⭐</span>
                <span className="text-lg">⭐</span>
                <span className="text-lg">⭐</span>
                <span className="text-lg">⭐</span>
              </div>
              <p className="text-white font-semibold text-sm mb-3">"Changed my life! Earning great income on my own terms."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">RK</div>
                <div>
                  <p className="text-white text-xs font-bold">Rajesh Kumar</p>
                  <p className="text-gray-500 text-xs">Professional Handyman</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Form */}
          <div>
            {/* Header Section */}
            <div className="text-center mb-10 animate-slideInUp" style={{animationDelay: '0.1s'}}>
              <div className="inline-flex items-center justify-center gap-3 mb-6 group">
                <div className="p-4 bg-gradient-to-br from-primary via-accent to-primary rounded-2xl shadow-2xl shadow-primary/50 transform hover:scale-110 hover:-rotate-6 transition-all duration-300 group-hover:shadow-3xl group-hover:shadow-primary/60">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-black bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent group-hover:text-white transition-all duration-300">HomeHero</h1>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">Professional Services Platform</p>
                </div>
              </div>
              
              {/* Success Badge */}
              <div className="flex justify-center mb-4">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500/20 to-emerald-500/10 border border-green-500/40 rounded-full backdrop-blur-sm hover:border-green-500/60 transition-all hover:shadow-lg hover:shadow-green-500/20 group cursor-pointer">
                  <span className="text-green-400 font-bold">✓</span>
                  <span className="text-sm font-semibold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Trusted by 50K+ professionals</span>
                </div>
              </div>
              
              <p className="text-gray-400 text-sm">Build your professional profile and start earning</p>
            </div>

            {/* Main Card with Enhanced Glass Effect */}
            <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-8 shadow-2xl animate-slideInUp relative overflow-hidden" style={{animationDelay: '0.2s', boxShadow: '0 25px 50px -12px rgba(255, 107, 53, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.2)'}}>
              {/* Premium Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-accent/5 rounded-3xl pointer-events-none\"></div>
              {/* Animated Card Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
              
              {/* Enhanced Step Indicator */}
              <div className="mb-10">
                <div className="flex justify-between items-center mb-8 relative">
                  {[1, 2, 3, 4].map((s) => (
                    <div key={s} className="flex flex-col items-center flex-1 relative">
                      {/* Step Circle with Enhanced Effect */}
                      <div className={`w-14 h-14 rounded-full font-bold flex items-center justify-center transition-all duration-500 text-sm mb-3 relative z-10 ${
                        s === step 
                          ? 'bg-gradient-to-br from-primary to-accent text-white shadow-2xl shadow-primary/50 scale-110 ring-4 ring-primary/20' 
                          : s < step 
                          ? 'bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-lg' 
                          : 'bg-slate-800/50 text-gray-500 border-2 border-gray-700/50'
                      }`}>
                        {s < step ? (
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <span>{s}</span>
                        )}
                      </div>
                      
                      {/* Step Label */}
                      <div className={`text-center transition-all duration-300 ${s <= step ? 'opacity-100' : 'opacity-60'}`}>
                        <p className={`text-xs font-bold ${s === step ? 'text-primary' : 'text-gray-400'}`}>
                          {s === 1 ? 'Info' : s === 2 ? 'Role' : s === 3 ? 'Skills' : 'Verify'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Enhanced Progress Bar */}
              <div className="w-full h-2 bg-slate-800/50 rounded-full overflow-hidden border border-slate-700/50">
                <div 
                  className="h-full bg-gradient-to-r from-primary via-accent to-primary rounded-full transition-all duration-700 shadow-lg shadow-primary/50"
                  style={{ width: `${((step - 1) / 3) * 100}%` }}
                ></div>
              </div>

            {/* ============ STEP 1: PERSONAL INFORMATION ============ */}
            {step === 1 && (
              <div className="animate-fadeIn">
                <div className="mb-8">
                  <div className="inline-block mb-3 p-2 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg">
                    <span className="text-2xl">👤</span>
                  </div>
                  <h2 className="text-3xl font-black text-white mb-2">Create Account</h2>
                  <p className="text-gray-400 text-sm">Enter your personal information to get started</p>
                </div>

                <div className="space-y-5">
                  {/* Full Name */}
                  <div className="group">
                    <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wide group-focus-within:text-primary transition-colors">Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('fullName')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="John Doe"
                        className={`w-full px-5 py-4 bg-slate-800/30 backdrop-blur-sm border-2 transition-all duration-300 rounded-xl text-white placeholder-gray-600 focus:outline-none font-medium ${
                          errors.fullName 
                            ? 'border-red-500/50 focus:border-red-500 focus:bg-red-500/5' 
                            : focusedField === 'fullName'
                            ? 'border-primary/50 focus:border-primary bg-white/5 shadow-lg shadow-primary/20'
                            : 'border-white/10 hover:border-white/20 focus:border-primary/50'
                        }`}
                      />
                      {formData.fullName && <span className="absolute right-4 top-4 text-green-400">✓</span>}
                    </div>
                    {errors.fullName && <p className="text-red-400 text-xs mt-2">{errors.fullName}</p>}
                  </div>

                  {/* Phone Number */}
                  <div className="group">
                    <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wide group-focus-within:text-primary transition-colors">Phone Number</label>
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="9876543210"
                        maxLength="10"
                        className={`w-full px-5 py-4 bg-slate-800/30 backdrop-blur-sm border-2 transition-all duration-300 rounded-xl text-white placeholder-gray-600 focus:outline-none font-medium ${
                          errors.phone 
                            ? 'border-red-500/50 focus:border-red-500 focus:bg-red-500/5' 
                            : focusedField === 'phone'
                            ? 'border-primary/50 focus:border-primary bg-white/5 shadow-lg shadow-primary/20'
                            : 'border-white/10 hover:border-white/20 focus:border-primary/50'
                        }`}
                      />
                      {formData.phone && formData.phone.length === 10 && <span className="absolute right-4 top-4 text-green-400">✓</span>}
                    </div>
                    {errors.phone && <p className="text-red-400 text-xs mt-2">{errors.phone}</p>}
                  </div>

                  {/* Email */}
                  <div className="group">
                    <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wide group-focus-within:text-primary transition-colors">Email Address</label>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="your.email@example.com"
                        className={`w-full px-5 py-4 bg-slate-800/30 backdrop-blur-sm border-2 transition-all duration-300 rounded-xl text-white placeholder-gray-600 focus:outline-none font-medium ${
                          errors.email 
                            ? 'border-red-500/50 focus:border-red-500 focus:bg-red-500/5' 
                            : focusedField === 'email'
                            ? 'border-primary/50 focus:border-primary bg-white/5 shadow-lg shadow-primary/20'
                            : 'border-white/10 hover:border-white/20 focus:border-primary/50'
                        }`}
                      />
                      {formData.email && <span className="absolute right-4 top-4 text-green-400">✓</span>}
                    </div>
                    {errors.email && <p className="text-red-400 text-xs mt-2">{errors.email}</p>}
                  </div>

                  {/* Password */}
                  <div className="group">
                    <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wide group-focus-within:text-primary transition-colors">Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('password')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="••••••••"
                        className={`w-full px-5 py-4 bg-slate-800/30 backdrop-blur-sm border-2 transition-all duration-300 rounded-xl text-white placeholder-gray-600 focus:outline-none font-medium pr-12 ${
                          errors.password 
                            ? 'border-red-500/50 focus:border-red-500 focus:bg-red-500/5' 
                            : focusedField === 'password'
                            ? 'border-primary/50 focus:border-primary bg-white/5 shadow-lg shadow-primary/20'
                            : 'border-white/10 hover:border-white/20 focus:border-primary/50'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-4 text-gray-500 hover:text-gray-300 transition-colors"
                      >
                        {showPassword ? '👁️' : '👁️‍🗨️'}
                      </button>
                    </div>
                    
                    {/* Password Strength */}
                    {formData.password && (
                      <div className="mt-3 p-3 bg-slate-800/30 rounded-lg border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-400">Strength:</span>
                          <span className={`text-xs font-bold ${
                            passwordStrength <= 2 ? 'text-red-400' :
                            passwordStrength === 3 ? 'text-yellow-400' :
                            'text-green-400'
                          }`}>
                            {passwordStrength <= 2 ? 'Weak' : passwordStrength === 3 ? 'Fair' : 'Strong'}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all rounded-full ${
                              passwordStrength <= 2 ? 'bg-gradient-to-r from-red-500 to-red-400 w-1/3' :
                              passwordStrength === 3 ? 'bg-gradient-to-r from-yellow-500 to-yellow-400 w-2/3' :
                              'bg-gradient-to-r from-green-500 to-green-400 w-full'
                            }`}
                          ></div>
                        </div>
                      </div>
                    )}
                    
                    {errors.password && <p className="text-red-400 text-xs mt-2">{errors.password}</p>}
                  </div>

                  {/* Confirm Password */}
                  <div className="group">
                    <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wide group-focus-within:text-primary transition-colors">Confirm Password</label>
                    <div className="relative">
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('confirmPassword')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="••••••••"
                        className={`w-full px-5 py-4 bg-slate-800/30 backdrop-blur-sm border-2 transition-all duration-300 rounded-xl text-white placeholder-gray-600 focus:outline-none font-medium ${
                          errors.confirmPassword 
                            ? 'border-red-500/50 focus:border-red-500 focus:bg-red-500/5' 
                            : focusedField === 'confirmPassword'
                            ? 'border-primary/50 focus:border-primary bg-white/5 shadow-lg shadow-primary/20'
                            : 'border-white/10 hover:border-white/20 focus:border-primary/50'
                        }`}
                      />
                      {formData.confirmPassword && formData.password === formData.confirmPassword && <span className="absolute right-4 top-4 text-green-400">✓</span>}
                    </div>
                    {errors.confirmPassword && <p className="text-red-400 text-xs mt-2">{errors.confirmPassword}</p>}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-3 pt-6">
                    <button
                      onClick={() => navigate('/login')}
                      className="flex-1 py-3 bg-slate-800/50 border border-white/10 hover:border-white/20 hover:bg-slate-800/70 text-gray-200 font-bold rounded-xl transition-all duration-300"
                    >
                      ← Back
                    </button>
                    <button
                      onClick={() => validateStep1() && setStep(2)}
                      className="flex-1 py-4 bg-gradient-to-r from-primary via-accent to-primary text-white font-bold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/50 active:scale-95 transform hover:-translate-y-1 relative overflow-hidden group"
                    >
                      <span className="relative z-10">Continue →</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300\"></div>
                    </button>
                  </div>

                  {/* Sign In Link */}
                  <p className="text-center text-sm text-gray-400 mt-6">
                    Already have an account?{' '}
                    <Link to="/login" className="text-primary hover:text-accent font-semibold transition-colors">Sign in</Link>
                  </p>
                </div>
              </div>
            )}

            {/* ============ STEP 2: CHOOSE YOUR ROLE ============ */}
            {step === 2 && (
              <div className="animate-fadeIn">
                <div className="mb-8">
                  <div className="inline-block mb-3 p-2 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h2 className="text-3xl font-black text-white mb-2">Choose Your Role</h2>
                  <p className="text-gray-400 text-sm">Select how you want to use HomeHero</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {/* Customer Card */}
                  <button
                    onClick={() => handleRoleSelect('user')}
                    className={`group relative overflow-hidden p-6 rounded-2xl transition-all duration-300 border-2 transform hover:-translate-y-1 ${
                      formData.role === 'user'
                        ? 'bg-gradient-to-br from-primary/30 to-accent/30 border-primary/50 shadow-2xl shadow-primary/30'
                        : 'bg-slate-800/30 border-white/10 hover:border-white/20 hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-300"></div>
                    <div className="relative z-10 text-left">
                      <div className="text-5xl mb-4">👤</div>
                      <h3 className="text-lg font-bold text-white mb-2">I'm a Customer</h3>
                      <p className="text-gray-400 text-xs mb-4">Book professional services</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-xs text-gray-400">
                          <span className="text-primary font-bold mt-0.5">✓</span>
                          <span>Browse all services</span>
                        </li>
                        <li className="flex items-start gap-2 text-xs text-gray-400">
                          <span className="text-primary font-bold mt-0.5">✓</span>
                          <span>Verified professionals</span>
                        </li>
                        <li className="flex items-start gap-2 text-xs text-gray-400">
                          <span className="text-primary font-bold mt-0.5">✓</span>
                          <span>Live tracking & support</span>
                        </li>
                      </ul>
                      {formData.role === 'user' && (
                        <div className="mt-4 p-2 bg-primary/20 rounded-lg text-primary font-bold text-xs text-center">✓ Selected</div>
                      )}
                    </div>
                  </button>

                  {/* Professional Card */}
                  <button
                    onClick={() => handleRoleSelect('worker')}
                    className={`group relative overflow-hidden p-6 rounded-2xl transition-all duration-300 border-2 transform hover:-translate-y-1 ${
                      formData.role === 'worker'
                        ? 'bg-gradient-to-br from-accent/30 to-primary/30 border-accent/50 shadow-2xl shadow-accent/30'
                        : 'bg-slate-800/30 border-white/10 hover:border-white/20 hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-primary/0 group-hover:from-accent/5 group-hover:to-primary/5 transition-all duration-300"></div>
                    <div className="relative z-10 text-left">
                      <div className="text-5xl mb-4">🔧</div>
                      <h3 className="text-lg font-bold text-white mb-2">I'm a Professional</h3>
                      <p className="text-gray-400 text-xs mb-4">Offer your services & earn</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-xs text-gray-400">
                          <span className="text-accent font-bold mt-0.5">✓</span>
                          <span>Set your own rates</span>
                        </li>
                        <li className="flex items-start gap-2 text-xs text-gray-400">
                          <span className="text-accent font-bold mt-0.5">✓</span>
                          <span>Manage bookings</span>
                        </li>
                        <li className="flex items-start gap-2 text-xs text-gray-400">
                          <span className="text-accent font-bold mt-0.5">✓</span>
                          <span>Grow your business</span>
                        </li>
                      </ul>
                      {formData.role === 'worker' && (
                        <div className="mt-4 p-2 bg-accent/20 rounded-lg text-accent font-bold text-xs text-center">✓ Selected</div>
                      )}
                    </div>
                  </button>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 bg-slate-800/50 border border-white/10 hover:border-white/20 hover:bg-slate-800/70 text-white font-bold rounded-xl transition-all"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => formData.role && (formData.role === 'user' ? handleSendOTP() : setStep(3))}
                    disabled={!formData.role || loading}
                    className="flex-1 py-3 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl transition-all hover:shadow-2xl hover:shadow-primary/50 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* ============ STEP 3: PROFESSIONAL DETAILS ============ */}
            {step === 3 && (
              <div className="animate-fadeIn">
                <div className="mb-8">
                  <div className="inline-block mb-3 p-2 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg">
                    <span className="text-2xl">🔧</span>
                  </div>
                  <h2 className="text-3xl font-black text-white mb-2">Professional Profile</h2>
                  <p className="text-gray-400 text-sm">Tell us about your expertise</p>
                </div>

                <div className="space-y-6">
                  {/* Skills Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-3 uppercase tracking-wide">Your Skills</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'electrician', label: 'Electrician', icon: '⚡' },
                        { id: 'plumber', label: 'Plumber', icon: '🚿' },
                        { id: 'ac_repair', label: 'AC Repair', icon: '❄️' },
                        { id: 'cleaning', label: 'Cleaning', icon: '🧹' },
                        { id: 'painting', label: 'Painting', icon: '🎨' },
                        { id: 'carpentry', label: 'Carpentry', icon: '🪵' },
                        { id: 'gardening', label: 'Gardening', icon: '🌱' },
                        { id: 'fitness', label: 'Fitness', icon: '💪' },
                        { id: 'tutoring', label: 'Tutoring', icon: '📚' },
                      ].map(skill => (
                        <button
                          key={skill.id}
                          type="button"
                          onClick={() => handleSkillToggle(skill.id)}
                          className={`p-4 rounded-xl text-center font-semibold transition-all duration-300 border-2 transform hover:scale-105 ${
                            formData.skills.includes(skill.id)
                              ? 'bg-gradient-to-br from-primary/40 to-accent/30 border-primary/50 shadow-lg shadow-primary/30'
                              : 'bg-slate-800/30 border-white/10 hover:border-white/20'
                          }`}
                        >
                          <div className="text-2xl mb-1">{skill.icon}</div>
                          <div className="text-xs">{skill.label}</div>
                        </button>
                      ))}
                    </div>
                    {errors.skills && <p className="text-red-400 text-xs mt-2">{errors.skills}</p>}
                  </div>

                  {/* Experience */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wide">Experience</label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className={`w-full px-5 py-4 bg-slate-800/30 backdrop-blur-sm border-2 transition-all duration-300 rounded-xl text-white focus:outline-none font-medium ${
                        errors.experience 
                          ? 'border-red-500/50 focus:border-red-500' 
                          : formData.experience
                          ? 'border-primary/50 bg-white/5 shadow-lg shadow-primary/20'
                          : 'border-white/10 hover:border-white/20 focus:border-primary/50'
                      }`}
                    >
                      <option value="">Select experience level...</option>
                      <option value="0-2">0-2 years (Fresher)</option>
                      <option value="2-5">2-5 years (Intermediate)</option>
                      <option value="5-10">5-10 years (Experienced)</option>
                      <option value="10+">10+ years (Expert)</option>
                    </select>
                    {errors.experience && <p className="text-red-400 text-xs mt-2">{errors.experience}</p>}
                  </div>

                  {/* Price Range */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wide">Price Range</label>
                    <select
                      name="priceRange"
                      value={formData.priceRange}
                      onChange={handleInputChange}
                      className={`w-full px-5 py-4 bg-slate-800/30 backdrop-blur-sm border-2 transition-all duration-300 rounded-xl text-white focus:outline-none font-medium ${
                        errors.priceRange 
                          ? 'border-red-500/50 focus:border-red-500' 
                          : formData.priceRange
                          ? 'border-primary/50 bg-white/5 shadow-lg shadow-primary/20'
                          : 'border-white/10 hover:border-white/20 focus:border-primary/50'
                      }`}
                    >
                      <option value="">Select price range...</option>
                      <option value="100-300">₹100 - ₹300 (Budget)</option>
                      <option value="300-600">₹300 - ₹600 (Standard)</option>
                      <option value="600-1000">₹600 - ₹1000 (Premium)</option>
                      <option value="1000+">₹1000+ (Luxury)</option>
                    </select>
                    {errors.priceRange && <p className="text-red-400 text-xs mt-2">{errors.priceRange}</p>}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={() => setStep(2)}
                      className="flex-1 py-3 bg-slate-800/50 border border-white/10 hover:border-white/20 hover:bg-slate-800/70 text-white font-bold rounded-xl transition-all"
                    >
                      ← Back
                    </button>
                    <button
                      onClick={handleSendOTP}
                      disabled={loading}
                      className="flex-1 py-3 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl transition-all hover:shadow-2xl hover:shadow-primary/50 active:scale-95 disabled:opacity-50"
                    >
                      {loading ? 'Sending OTP...' : 'Next →'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ============ STEP 4: OTP VERIFICATION ============ */}
            {step === 4 && (
              <div className="animate-fadeIn">
                <div className="mb-8">
                  <div className="inline-block mb-3 p-2 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg">
                    <span className="text-2xl">✅</span>
                  </div>
                  <h2 className="text-3xl font-black text-white mb-2">Verify Phone</h2>
                  <p className="text-gray-400 text-sm">We've sent an OTP to <span className="text-white font-semibold">{formData.phone}</span></p>
                </div>

                {/* OTP Info Box */}
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-white/10 rounded-xl p-5 mb-8">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">📱</span>
                    <div>
                      <p className="text-gray-400 text-xs">Check your SMS</p>
                      <p className="text-white font-bold text-sm">{formData.phone}</p>
                      <p className="text-gray-500 text-xs">OTP expires in 10 minutes</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* OTP Input */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-3 uppercase tracking-wide">Enter 6-Digit OTP</label>
                    <input
                      type="text"
                      name="otp"
                      value={formData.otp}
                      onChange={(e) => {
                        if (e.target.value.length <= 6 && /^\d*$/.test(e.target.value)) {
                          handleInputChange(e);
                        }
                      }}
                      placeholder="000000"
                      maxLength="6"
                      className={`w-full text-center text-5xl tracking-[0.2em] font-black px-5 py-6 bg-slate-800/30 backdrop-blur-sm border-2 transition-all duration-300 rounded-xl text-white placeholder-gray-600 focus:outline-none ${
                        errors.otp 
                          ? 'border-red-500/50 focus:border-red-500 focus:bg-red-500/5' 
                          : formData.otp && formData.otp.length === 6
                          ? 'border-green-500/50 focus:border-green-500 bg-green-500/5 shadow-lg shadow-green-500/20'
                          : 'border-white/10 hover:border-white/20 focus:border-primary/50'
                      }`}
                    />
                    {errors.otp && <p className="text-red-400 text-xs mt-2 text-center">{errors.otp}</p>}
                    {formData.otp && formData.otp.length === 6 && !errors.otp && (
                      <p className="text-green-400 text-xs mt-2 text-center font-bold">✓ OTP received</p>
                    )}
                  </div>

                  {/* Verify Button */}
                  <button
                    onClick={handleVerifyOTP}
                    disabled={loading || formData.otp.length !== 6}
                    className="w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/50 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-lg transform hover:scale-105"
                  >
                    {loading ? '🔄 Verifying...' : formData.otp.length === 6 ? '✓ Verify & Create Account' : 'Enter OTP to Continue'}
                  </button>

                  {/* Resend OTP */}
                  <div className="bg-slate-800/30 border border-white/10 rounded-xl p-4 text-center">
                    <p className="text-gray-400 text-xs mb-2">Didn't receive the OTP?</p>
                    <button
                      type="button"
                      onClick={() => {
                        setLoading(true);
                        setTimeout(() => {
                          setFormData(prev => ({...prev, otp: ''}));
                          setOtpSent(true);
                          setLoading(false);
                        }, 1000);
                      }}
                      disabled={loading}
                      className="text-primary hover:text-accent font-bold transition-colors text-sm"
                    >
                      {loading ? '⏳ Sending...' : '📤 Resend OTP'}
                    </button>
                  </div>

                  {/* Back Button */}
                  <button
                    onClick={() => setStep(formData.role === 'worker' ? 3 : 2)}
                    className="w-full py-3 bg-slate-800/50 border border-white/10 hover:border-white/20 hover:bg-slate-800/70 text-white font-bold rounded-xl transition-all"
                  >
                    ← Back
                  </button>
                </div>
              </div>
            )}
            </div>
            {/* End Main Card */}
          </div>
          {/* End Right Panel */}
        </div>
      </div>
    </div>
  );
}
