import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Menu, X, LogIn, User, MapPin } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/#services' },
    { label: 'Become a Partner', path: '/provider/onboarding' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-[100] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
            <MapPin size={24} />
          </div>
          <span className="text-2xl font-black tracking-tight text-gray-900">SADHAN</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <button 
              onClick={() => navigate('/profile')}
              className="flex items-center space-x-2 px-5 py-2.5 bg-gray-50 text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-colors border border-gray-200"
            >
              <User size={18} />
              <span>Account</span>
            </button>
          ) : (
            <>
              <Link to="/login" className="text-sm font-bold text-gray-900 hover:text-blue-600 px-4">Log in</Link>
              <Link 
                to="/login" 
                className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-shadow shadow-lg shadow-blue-200"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-gray-500" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-6 py-8 space-y-6 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="block text-xl font-bold text-gray-900"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-6 border-t border-gray-100 flex flex-col space-y-4">
            {user ? (
              <Link to="/profile" className="flex items-center space-x-2 text-xl font-bold" onClick={() => setIsOpen(false)}>
                <User size={24} />
                <span>My Profile</span>
              </Link>
            ) : (
              <Link to="/login" className="flex items-center space-x-2 text-xl font-bold text-blue-600" onClick={() => setIsOpen(false)}>
                <LogIn size={24} />
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
