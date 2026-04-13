export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="text-4xl">🏠</div>
              <div>
                <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  HomeHero
                </h3>
                <p className="text-xs text-gray-400">Premium Home Services</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Connecting homes with trusted professionals. Quality, reliability, and excellence in every service.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-primary/20 hover:bg-primary rounded-full flex items-center justify-center transition text-primary hover:text-white">
                f
              </a>
              <a href="#" className="w-10 h-10 bg-primary/20 hover:bg-primary rounded-full flex items-center justify-center transition text-primary hover:text-white">
                𝕏
              </a>
              <a href="#" className="w-10 h-10 bg-primary/20 hover:bg-primary rounded-full flex items-center justify-center transition text-primary hover:text-white">
                in
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">🔧 Plumbing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">⚡ Electrical</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">🧹 Cleaning</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">🎨 Painting</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">🪵 Carpentry</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">❄️ HVAC</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Press</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Investor Relations</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Support</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Safety</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Become Partner</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Feedback</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Cookie Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Cancellation Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition font-medium">Contact Methods</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-12"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} HomeHero. All rights reserved. | Crafted with ❤️ for India
          </p>
          
          {/* Payment Methods */}
          <div className="flex items-center gap-4">
            <span className="text-gray-400 text-sm font-semibold">We Accept:</span>
            <div className="flex gap-3">
              <div className="px-3 py-1 bg-primary/10 rounded text-xs font-semibold text-primary">UPI</div>
              <div className="px-3 py-1 bg-primary/10 rounded text-xs font-semibold text-primary">Cards</div>
              <div className="px-3 py-1 bg-primary/10 rounded text-xs font-semibold text-primary">Wallets</div>
              <div className="px-3 py-1 bg-primary/10 rounded text-xs font-semibold text-primary">Net Banking</div>
            </div>
          </div>

          {/* Download Apps */}
          <div className="flex items-center gap-4">
            <a href="#" className="px-4 py-2 bg-primary/10 hover:bg-primary/20 rounded-lg font-semibold text-sm text-primary transition flex items-center gap-2">
              📱 iOS App
            </a>
            <a href="#" className="px-4 py-2 bg-primary/10 hover:bg-primary/20 rounded-lg font-semibold text-sm text-primary transition flex items-center gap-2">
              🤖 Android App
            </a>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-wrap justify-center items-center gap-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">150K+</p>
            <p className="text-xs text-gray-400">Happy Customers</p>
          </div>
          <div className="w-1 h-8 bg-gray-700"></div>
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">4.9★</p>
            <p className="text-xs text-gray-400">App Rating</p>
          </div>
          <div className="w-1 h-8 bg-gray-700"></div>
          <div className="text-center">
            <p className="text-2xl font-bold text-secondary">5000+</p>
            <p className="text-xs text-gray-400">Professionals</p>
          </div>
          <div className="w-1 h-8 bg-gray-700"></div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">24/7</p>
            <p className="text-xs text-gray-400">Support</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
