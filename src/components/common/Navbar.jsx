import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './Button';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const profile = localStorage.getItem('userProfile');
    setIsLoggedIn(loggedIn);
    if (profile) {
      setUserProfile(JSON.parse(profile));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userProfile');
    setIsLoggedIn(false);
    setUserProfile(null);
    navigate('/');
    setMobileOpen(false);
  };

  return (
    <nav className="bg-gradient-to-r from-white via-white to-water-100 shadow-lg sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="text-3xl">🏠</div>
          <div>
            <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              HomeHero
            </h1>
            <p className="text-xs text-gray-600 font-semibold">Premium Home Services</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="/" className="text-gray-700 font-semibold hover:text-primary transition relative group">
            Home
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="/services" className="text-gray-700 font-semibold hover:text-primary transition relative group">
            Services
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="/booking-history" className="text-gray-700 font-semibold hover:text-primary transition relative group">
            Bookings 📋
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="/tracking" className="text-gray-700 font-semibold hover:text-primary transition relative group">
            Tracking 🔥
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="/about" className="text-gray-700 font-semibold hover:text-primary transition relative group">
            About
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="/contact" className="text-gray-700 font-semibold hover:text-primary transition relative group">
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300"></span>
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {!isLoggedIn ? (
            <>
              <Button 
                onClick={() => navigate('/login')}
                variant="outline" 
                className="rounded-lg px-6 py-2 font-semibold hover:border-primary hover:text-primary transition"
              >
                🔐 Login
              </Button>
              <Button 
                onClick={() => navigate('/signup')}
                className="bg-gradient-to-r from-primary to-accent text-white rounded-lg px-6 py-2 font-semibold hover:shadow-lg transition"
              >
                📝 Sign Up
              </Button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-lg">
                <span className="text-lg">👤</span>
                <span className="font-semibold text-gray-700">{userProfile?.name || 'User'}</span>
              </div>
              <Button 
                onClick={() => navigate(userProfile?.role === 'worker' ? '/worker-dashboard' : '/profile')}
                className="bg-gradient-to-r from-primary to-accent text-white rounded-lg px-6 py-2 font-semibold hover:shadow-lg transition"
              >
                {userProfile?.role === 'worker' ? '⚙️ Dashboard' : '👤 Profile'}
              </Button>
              <Button 
                onClick={handleLogout}
                variant="outline" 
                className="rounded-lg px-6 py-2 font-semibold hover:border-red-500 hover:text-red-500 transition"
              >
                🚪 Logout
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-2xl font-bold hover:text-primary transition"
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-3 animate-in">
          <a href="/" className="block px-4 py-2 text-gray-700 font-semibold hover:text-primary hover:bg-primary/5 rounded-lg transition">
            Home
          </a>
          <a href="/services" className="block px-4 py-2 text-gray-700 font-semibold hover:text-primary hover:bg-primary/5 rounded-lg transition">
            Services
          </a>
          <a href="/booking-history" className="block px-4 py-2 text-gray-700 font-semibold hover:text-primary hover:bg-primary/5 rounded-lg transition">
            Bookings 📋
          </a>
          <a href="/tracking" className="block px-4 py-2 text-gray-700 font-semibold hover:text-primary hover:bg-primary/5 rounded-lg transition">
            Tracking 🔥
          </a>
          <a href="/about" className="block px-4 py-2 text-gray-700 font-semibold hover:text-primary hover:bg-primary/5 rounded-lg transition">
            About
          </a>
          <a href="/contact" className="block px-4 py-2 text-gray-700 font-semibold hover:text-primary hover:bg-primary/5 rounded-lg transition">
            Contact
          </a>
          <div className="pt-4 border-t space-y-2">
            {!isLoggedIn ? (
              <>
                <Button 
                  onClick={() => {
                    navigate('/login');
                    setMobileOpen(false);
                  }}
                  variant="outline" 
                  className="w-full rounded-lg py-2 font-semibold hover:border-primary hover:text-primary transition"
                >
                  🔐 Login
                </Button>
                <Button 
                  onClick={() => {
                    navigate('/signup');
                    setMobileOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-primary to-accent text-white rounded-lg py-2 font-semibold"
                >
                  📝 Sign Up
                </Button>
              </>
            ) : (
              <>
                <div className="px-4 py-2 bg-slate-100 rounded-lg flex items-center gap-2">
                  <span className="text-lg">👤</span>
                  <span className="font-semibold text-gray-700">{userProfile?.name || 'User'}</span>
                </div>
                <Button 
                  onClick={() => {
                    navigate(userProfile?.role === 'worker' ? '/worker-dashboard' : '/profile');
                    setMobileOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-primary to-accent text-white rounded-lg py-2 font-semibold"
                >
                  {userProfile?.role === 'worker' ? '⚙️ Dashboard' : '👤 Profile'}
                </Button>
                <Button 
                  onClick={() => {
                    handleLogout();
                    setMobileOpen(false);
                  }}
                  variant="outline" 
                  className="w-full rounded-lg py-2 font-semibold hover:border-red-500 hover:text-red-500 transition"
                >
                  🚪 Logout
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
