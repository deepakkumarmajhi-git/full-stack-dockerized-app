import { useState } from 'react';
import { Menu, X, LogIn } from 'lucide-react';
import { Button } from './ui/button';

interface NavbarProps {
  onAdminLogin: () => void;
}

export function Navbar({ onAdminLogin }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Cultural Events', href: '#events' },
    { name: 'Food Fest', href: '#food' },
    { name: 'About Us', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Announcements', href: '#announcements' },
    { name: 'Results', href: '#results' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 backdrop-blur-md bg-opacity-95 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-white text-xl tracking-wide">✨ SHARAT UTSAV 2025</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-white hover:bg-white hover:bg-opacity-20 px-3 py-2 rounded-md transition-all duration-200"
                  style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.3)' }}
                >
                  {link.name}
                </a>
              ))}
              <Button
                onClick={onAdminLogin}
                variant="outline"
                size="sm"
                className="bg-white text-purple-600 hover:bg-purple-50 border-none"
              >
                <LogIn className="h-4 w-4 mr-2" />
                Admin
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white hover:bg-opacity-20 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-purple-700 bg-opacity-95">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white hover:bg-white hover:bg-opacity-20 block px-3 py-2 rounded-md"
                style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.3)' }}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Button
              onClick={() => {
                onAdminLogin();
                setIsOpen(false);
              }}
              variant="outline"
              size="sm"
              className="w-full bg-white text-purple-600 hover:bg-purple-50 border-none mt-2"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Admin Login
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
