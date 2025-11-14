import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-900 via-pink-900 to-orange-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl mb-4">Sharat Utsav 2025</h3>
            <p className="text-gray-300 mb-4">
              Celebrating culture, tradition, and artistic excellence. Join us for an unforgettable journey through India's rich heritage.
            </p>
            <div className="flex gap-4">
                <a
    href="https://www.facebook.com/share/1Ad2xRJWkF/?mibextid=wwXIfr"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-yellow-300 transition-colors"
    aria-label="Facebook"
  >
    <Facebook className="h-6 w-6" />
  </a>
                <a
    href="https://www.instagram.com/gecbbsrofficial?igsh=Z3o2bXZzc2gyOW1t"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-yellow-300 transition-colors"
    aria-label="Instagram"
  >
    <Instagram className="h-6 w-6" />
  </a>
              {/* <a href="#" className="hover:text-yellow-300 transition-colors" aria-label="Twitter">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-yellow-300 transition-colors" aria-label="YouTube">
                <Youtube className="h-6 w-6" />
              </a> */}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-yellow-300 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#events" className="text-gray-300 hover:text-yellow-300 transition-colors">
                  Cultural Events
                </a>
              </li>
              <li>
                <a href="#food" className="text-gray-300 hover:text-yellow-300 transition-colors">
                  Food Fest
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-300 hover:text-yellow-300 transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#results" className="text-gray-300 hover:text-yellow-300 transition-colors">
                  Results
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-yellow-300 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">
                  Gandhi Engineering College (GEC), Bhubaneswar<br />
                  odisha-752054
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-yellow-300 flex-shrink-0" />
                <a href="tel:+911234567890" className="text-gray-300 hover:text-yellow-300 transition-colors">
                  +91 9040498327
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-yellow-300 flex-shrink-0" />
                <a href="mailto:info@sharatutsav.com" className="text-gray-300 hover:text-yellow-300 transition-colors">
                  info@sharatutsav.com
                </a>
              </li>
            </ul>
          </div>
        </div>
         {/* Developer Section */}
<div className="border-t border-white/20 mt-10 pt-6 flex flex-col md:flex-row items-center md:items-center justify-between">
  {/* Left side (empty for now, you could add something later) */}
  <div className="flex-1"></div>

  {/* Right side: Developer Info */}
  <div className="flex items-center gap-4 bg-white/10 px-6 py-3 rounded-2xl shadow-lg backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
    <div className="relative">
      <img
        src="https://drive.google.com/thumbnail?id=1pSOiHCamjLOeTl8ea5Sy6_ewGZEcysnn&sz=w600"
        alt="Developer"
        className="w-16 h-16 rounded-full border-4 border-yellow-400 object-cover shadow-md"
      />
      <div className="absolute inset-0 rounded-full ring-2 ring-yellow-400/50 animate-pulse"></div>
    </div>
    <div className="text-gray-200">
      <p className="text-sm md:text-base font-medium">
        Developed by{' '}
        <span className="text-yellow-300 font-semibold hover:text-yellow-200 transition-colors">
          Abhinandan Mahanta
        </span>
      </p>
      <p className="text-xs text-gray-400 italic">
        Web Developer | Creative Designer
      </p>
    </div>
  </div>
</div>

{/* Bottom Bar */}
<div className="border-t border-white border-opacity-20 pt-6 text-center mt-6">
  <p className="text-gray-300">
    © {new Date().getFullYear()} Sharat Utsav. All rights reserved.
  </p>
  <p className="text-gray-400 text-sm mt-2">
    Proudly celebrating Indian culture and heritage
  </p>
</div>
      </div>
    </footer>
  );
}