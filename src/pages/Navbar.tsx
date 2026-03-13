import { QrCode, User } from 'lucide-react'; 
import { useState } from 'react';
import { Link } from 'react-router-dom';

type PageId = "home" | "services" | "pricing" | "register" | "login" | "documentation" | "other";

interface NavbarProps {
  currentPage: string;
  isLoggedIn: boolean; 
  hotelNameSlug: string | null; 
}

export default function Navbar({ currentPage, isLoggedIn, hotelNameSlug }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { name: string, id: PageId, path: string }[] = [
    { name: 'Home', id: 'home', path: '/' }, 
    { name: 'Services', id: 'services', path: '/services' },
    { name: 'Pricing', id: 'pricing', path: '/pricing' },
  ];

  const renderAuthButtons = () => (
    <>
      <Link
        to="/login"
        className="px-4 py-2 text-gray-700 text-sm font-medium rounded-lg hover:text-gray-900 transition-colors"
      >
        Login
      </Link>
      <Link
        to="/register"
        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-medium rounded-lg hover:shadow-lg hover:scale-105 transition-all"
      >
        Get Started
      </Link>
    </>
  );

  const renderGuestProfile = () => {
      const dashboardPath = hotelNameSlug ? `/${hotelNameSlug}/dashboard` : '/login'; 

      return (
          <Link 
              to={dashboardPath} 
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              title="Dashboard" 
          >
              <User className="w-6 h-6 text-gray-700" />
          </Link>
      );
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            to="/"
            className="flex items-center space-x-2 group"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <QrCode className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">BandAccess</span>
          </Link>

          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className={`text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {isLoggedIn ? renderGuestProfile() : renderAuthButtons()}
            
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-gray-900 transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-full h-0.5 bg-gray-900 transition-all ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`w-full h-0.5 bg-gray-900 transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-gray-200">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                onClick={() => setIsOpen(false)} 
                className={`block w-full text-left px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  currentPage === item.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {item.name}
              </Link>
            ))}

            {isLoggedIn ? (
                <Link
                    to={hotelNameSlug ? `/${hotelNameSlug}/dashboard` : '/login'} 
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-2 block w-full text-left px-4 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50"
                >
                    <User className="w-5 h-5" />
                    <span>Dashboard</span>
                </Link>
            ) : (
                <>
                    {/* Mobile Login Button */}
                    <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-left px-4 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50"
                    >
                    Login
                    </Link>
                    {/* Mobile Get Started Button */}
                    <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-medium rounded-lg text-center"
                    >
                    Get Started
                    </Link>
                </>
            )}
            
          </div>
        )}
      </div>
    </nav>
  );
}