import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { Button } from '../components/common/Button';
import { Link } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Login, 2: OTP
  const [loginMethod, setLoginMethod] = useState('password'); // password or otp
  const [formData, setFormData] = useState({
    phone: '',
    password: '',
    otp: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Login with Password
  const handlePasswordLogin = () => {
    const newErrors = {};
    if (!formData.phone.trim()) newErrors.phone = 'Phone number or email is required';
    if (!formData.password) newErrors.password = 'Password is required';

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        simulateLogin('password');
        setLoading(false);
      }, 1000);
    }
  };

  // Send OTP
  const handleSendOTP = () => {
    const newErrors = {};
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!/^[0-9]{10}$/.test(formData.phone)) newErrors.phone = 'Phone must be 10 digits';

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      setTimeout(() => {
        setStep(2);
        setLoading(false);
      }, 1000);
    }
  };

  // Verify OTP
  const handleVerifyOTP = () => {
    if (!formData.otp || formData.otp.length !== 6) {
      setErrors({ otp: 'Please enter a valid 6-digit OTP' });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      simulateLogin('otp');
      setLoading(false);
    }, 1000);
  };

  // Simulate Login and Redirect
  const simulateLogin = (method) => {
    // Get user profile from localStorage (if exists from signup)
    const userProfile = localStorage.getItem('userProfile');
    
    if (userProfile) {
      const profile = JSON.parse(userProfile);
      localStorage.setItem('isLoggedIn', 'true');
      
      // Redirect based on role
      if (profile.role === 'worker') {
        navigate('/worker-dashboard');
      } else {
        navigate('/');
      }
    } else {
      // Demo login - create demo profile
      const demoProfile = {
        name: 'Demo User',
        phone: formData.phone,
        role: 'user'
      };
      localStorage.setItem('userProfile', JSON.stringify(demoProfile));
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/');
    }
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
          
          {/* Left Panel - Benefits */}
          <div className="hidden lg:flex flex-col justify-center items-start space-y-8 animate-slideInUp">
            {/* Benefit 1 */}
            <div className="flex gap-6 group cursor-pointer hover:scale-105 transition-all duration-300 p-4 rounded-2xl hover:bg-white/5 hover:backdrop-blur-sm">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 group-hover:from-primary/50 group-hover:to-accent/50 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/30">
                  <span className="text-3xl">🚀</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-black text-white mb-2">Quick Access</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Sign in instantly with your phone number or password. Access your jobs and earnings anytime, anywhere.</p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="flex gap-6 group cursor-pointer hover:scale-105 transition-all duration-300 p-4 rounded-2xl hover:bg-white/5 hover:backdrop-blur-sm">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 group-hover:from-primary/50 group-hover:to-accent/50 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/30">
                  <span className="text-3xl">⚙️</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-black text-white mb-2">Easy Setup</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Two login methods for convenience. Use your password or get an OTP to your phone. Choose what works best for you.</p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="flex gap-6 group cursor-pointer hover:scale-105 transition-all duration-300 p-4 rounded-2xl hover:bg-white/5 hover:backdrop-blur-sm">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 group-hover:from-primary/50 group-hover:to-accent/50 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/30">
                  <span className="text-3xl">🔐</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-black text-white mb-2">Secure & Fast</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Your account is protected with enterprise-grade security. Login in seconds with end-to-end encryption.</p>
              </div>
            </div>

            {/* Benefit 4 */}
            <div className="flex gap-6 group cursor-pointer hover:scale-105 transition-all duration-300 p-4 rounded-2xl hover:bg-white/5 hover:backdrop-blur-sm">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 group-hover:from-primary/50 group-hover:to-accent/50 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/30">
                  <span className="text-3xl">⭐</span>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-black text-white mb-2">Join Thousands</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Be part of a thriving community of professionals earning sustainable income on their own terms.</p>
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
                  <p className="text-2xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:scale-110 transition-transform">24/7</p>
                  <p className="text-xs text-gray-400 font-semibold mt-1">Support</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-white/10 to-white/5 rounded-xl border border-white/20 hover:border-primary/50 transition-all hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/20 cursor-pointer group">
                  <p className="text-2xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:scale-110 transition-transform">100%</p>
                  <p className="text-xs text-gray-400 font-semibold mt-1">Secure</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Login Form */}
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
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">Welcome Back</p>
                </div>
              </div>
              
              {/* Security Badge */}
              <div className="flex justify-center mb-4">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500/20 to-emerald-500/10 border border-green-500/40 rounded-full backdrop-blur-sm hover:border-green-500/60 transition-all hover:shadow-lg hover:shadow-green-500/20 group cursor-pointer">
                  <span className="text-green-400 font-bold">🔒</span>
                  <span className="text-sm font-semibold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Enterprise Security</span>
                </div>
              </div>
              
              <p className="text-gray-400 text-sm">Sign in to your account and manage your professional profile</p>
            </div>

            {/* Main Card */}
            <div className="backdrop-blur-3xl bg-gradient-to-br from-white/15 via-white/8 to-white/5 border border-white/30 rounded-3xl p-8 shadow-2xl animate-slideInUp relative overflow-hidden" style={{animationDelay: '0.2s', boxShadow: '0 25px 50px -12px rgba(255, 107, 53, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.2)'}}>
              {/* Premium Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-accent/5 rounded-3xl pointer-events-none\"></div>
              
              {step === 1 ? (
                <div className="animate-fadeIn">
                  <div className="mb-6">
                    <div className="inline-block mb-3 p-2 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg">
                      <span className="text-2xl">🔐</span>
                    </div>
                    <h2 className="text-3xl font-black text-white mb-2">Sign In</h2>
                    <p className="text-gray-400 text-sm">Choose your preferred login method</p>
                  </div>

                  {/* Login Method Tabs */}
                  <div className="flex gap-3 mb-6 bg-slate-900/50 p-1.5 rounded-xl border border-white/10 backdrop-blur-sm">
                    <button
                      onClick={() => {
                        setLoginMethod('password');
                        setErrors({});
                      }}
                      className={`flex-1 py-3 font-black rounded-lg transition-all duration-300 ${
                        loginMethod === 'password'
                          ? 'bg-gradient-to-r from-primary via-accent to-primary text-white shadow-lg shadow-primary/40'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      🔐 Password
                    </button>
                    <button
                      onClick={() => {
                        setLoginMethod('otp');
                        setErrors({});
                      }}
                      className={`flex-1 py-3 font-black rounded-lg transition-all duration-300 ${
                        loginMethod === 'otp'
                          ? 'bg-gradient-to-r from-primary via-accent to-primary text-white shadow-lg shadow-primary/40'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      📱 OTP
                    </button>
                  </div>

                  {loginMethod === 'password' && (
                    <form className="space-y-5">
                      <div className="group">
                        <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wide">Phone or Email</label>
                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="10-digit mobile or email"
                          className={`w-full px-5 py-4 bg-slate-800/30 backdrop-blur-sm border-2 transition-all rounded-xl text-white placeholder-gray-600 focus:outline-none ${errors.phone ? 'border-red-500/50' : 'border-white/10 focus:border-primary/50'}`}
                        />
                        {errors.phone && <p className="text-red-400 text-xs mt-2">{errors.phone}</p>}
                      </div>

                      <div className="group">
                        <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wide">Password</label>
                        <input
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          placeholder="••••••••"
                          className={`w-full px-5 py-4 bg-slate-800/30 backdrop-blur-sm border-2 transition-all rounded-xl text-white placeholder-gray-600 focus:outline-none ${errors.password ? 'border-red-500/50' : 'border-white/10 focus:border-primary/50'}`}
                        />
                        {errors.password && <p className="text-red-400 text-xs mt-2">{errors.password}</p>}
                      </div>

                      <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" name="rememberMe" checked={formData.rememberMe} onChange={handleInputChange} className="w-5 h-5 rounded accent-primary" />
                          <span className="text-gray-300 font-semibold text-sm">Remember me</span>
                        </label>
                        <button type="button" className="text-primary font-bold hover:text-accent text-sm">Forgot?</button>
                      </div>

                      <button onClick={handlePasswordLogin} disabled={loading} className="w-full py-4 bg-gradient-to-r from-primary via-accent to-primary text-white font-bold rounded-xl transition-all hover:shadow-2xl hover:shadow-primary/50 disabled:opacity-50 transform hover:scale-105">
                        {loading ? '🔄 Signing in...' : '✅ Sign In'}
                      </button>
                    </form>
                  )}

                  {loginMethod === 'otp' && (
                    <form className="space-y-5">
                      <div className="group">
                        <label className="block text-xs font-semibold text-gray-300 mb-2 uppercase tracking-wide">Phone Number</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="10-digit mobile" maxLength="10" className={`w-full px-5 py-4 bg-slate-800/30 backdrop-blur-sm border-2 transition-all rounded-xl text-white placeholder-gray-600 focus:outline-none ${errors.phone ? 'border-red-500/50' : 'border-white/10 focus:border-primary/50'}`} />
                        {errors.phone && <p className="text-red-400 text-xs mt-2">{errors.phone}</p>}
                      </div>
                      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-white/10 rounded-xl p-4">
                        <p className="text-gray-400 text-xs text-center">We'll send you a 6-digit OTP</p>
                      </div>
                      <button onClick={handleSendOTP} disabled={loading} className="w-full py-4 bg-gradient-to-r from-primary via-accent to-primary text-white font-bold rounded-xl transition-all hover:shadow-2xl hover:shadow-primary/50 disabled:opacity-50 transform hover:scale-105">
                        {loading ? '🔄 Sending...' : '📤 Send OTP'}
                      </button>
                    </form>
                  )}

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-white/10"></div>
                    </div>
                    <div className="relative flex justify-center"><span className="px-3 bg-gradient-to-br from-white/15 via-white/8 to-white/5 text-gray-400 font-bold text-xs">OR</span></div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <button onClick={() => {localStorage.setItem('userProfile', JSON.stringify({name: 'Demo User', phone: '9876543210', role: 'user'})); localStorage.setItem('isLoggedIn', 'true'); navigate('/');}} className="py-3 bg-slate-800/50 hover:bg-slate-700/50 text-gray-200 font-bold rounded-xl border border-white/10 hover:border-primary/30 transition-all transform hover:-translate-y-1">
                      👤 Demo (User)
                    </button>
                    <button onClick={() => {localStorage.setItem('userProfile', JSON.stringify({name: 'Demo Worker', phone: '9876543211', role: 'worker', skills: ['Electrician'], experience: 'experienced'})); localStorage.setItem('isLoggedIn', 'true'); navigate('/worker-dashboard');}} className="py-3 bg-slate-800/50 hover:bg-slate-700/50 text-gray-200 font-bold rounded-xl border border-white/10 hover:border-accent/30 transition-all transform hover:-translate-y-1">
                      🔧 Demo (Worker)
                    </button>
                  </div>

                  <p className="text-center text-gray-400 font-semibold"><Link to="/signup" className="text-primary hover:text-accent font-bold">Don't have account? Sign up</Link></p>
                </div>
              ) : (
                <div className="animate-fadeIn">
                  <div className="mb-8 text-center">
                    <div className="inline-block mb-3 p-2 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg">
                      <span className="text-2xl">✅</span>
                    </div>
                    <h2 className="text-3xl font-black text-white mb-2">Verify OTP</h2>
                    <p className="text-gray-400 text-sm">Enter the 6-digit code sent to <span className="text-white font-semibold">{formData.phone}</span></p>
                  </div>

                  <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-white/10 rounded-xl p-5 mb-6">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">📱</span>
                      <div>
                        <p className="text-gray-400 text-xs">Check your SMS</p>
                        <p className="text-white font-bold text-sm">{formData.phone}</p>
                        <p className="text-gray-500 text-xs">OTP expires in 10 minutes</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6 mb-2">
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

                    <button
                      onClick={handleVerifyOTP}
                      disabled={loading || formData.otp.length !== 6}
                      className="w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/50 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-lg transform hover:scale-105"
                    >
                      {loading ? '🔄 Verifying...' : formData.otp.length === 6 ? '✓ Verify & Sign In' : 'Enter OTP'}
                    </button>

                    <div className="bg-slate-800/30 border border-white/10 rounded-xl p-4 text-center">
                      <p className="text-gray-400 text-xs mb-2">Didn't receive OTP?</p>
                      <button
                        type="button"
                        onClick={() => {
                          setLoading(true);
                          setTimeout(() => {
                            setFormData(prev => ({...prev, otp: ''}));
                            setLoading(false);
                          }, 1000);
                        }}
                        disabled={loading}
                        className="text-primary hover:text-accent font-bold transition-colors text-sm"
                      >
                        {loading ? '⏳ Sending...' : '📤 Resend OTP'}
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        setStep(1);
                        setFormData({ phone: '', password: '', otp: '', rememberMe: false });
                        setErrors({});
                      }}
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

