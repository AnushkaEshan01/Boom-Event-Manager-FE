import { QrCode, Heart } from 'lucide-react';
import { Link } from 'react-router-dom'; 

type PageId = "home" | "services" | "pricing" | "register" | "login" | "documentation";

interface FooterProps {
}

export default function Footer() { 
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <QrCode className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-white">BandAccess</span>
            </div>
            <p className="text-gray-400 max-w-md">
              Manage facility access & billing with QR wristbands. Universal access system for hotels, events, gaming centers, and entertainment spaces.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-white transition-colors"> 
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/login" className="hover:text-white transition-colors"> 
                  Login
                </Link>
              </li>
              <li>
                <Link to="/documentation" className="hover:text-white transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-white transition-colors"> 
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} BandAccess. All rights reserved.
          </p>
          <div className="flex items-center text-gray-400 text-sm">
            Made with <Heart className="w-4 h-4 mx-1 text-red-500 fill-red-500" /> BandAccess
          </div>
        </div>
      </div>
    </footer>
  );
}