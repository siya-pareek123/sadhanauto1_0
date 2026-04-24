import { Link } from 'react-router-dom';
import { MapPin, Phone, Shield, Info, Mail } from 'lucide-react';


export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <MapPin size={24} />
            </div>
            <span className="text-2xl font-black tracking-tight">SADHAN</span>
          </Link>
          <p className="text-gray-400 leading-relaxed mb-6">
            Providing intelligent logistics and utility solutions across India. Reliable, fast, and transparent.
          </p>
          <div className="flex space-x-4">
            <SocialIcon icon={<Phone size={20} />} />
            <SocialIcon icon={<Shield size={20} />} />
            <SocialIcon icon={<Info size={20} />} />
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Services</h4>
          <ul className="space-y-4 text-gray-400">
            <li><Link to="/login" className="hover:text-white transition-colors">Car Booking</Link></li>
            <li><Link to="/login" className="hover:text-white transition-colors">Truck Logistics</Link></li>
            <li><Link to="/login" className="hover:text-white transition-colors">Water Tanker</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">Fleet Management</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-gray-400">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Newsletter</h4>
          <p className="text-gray-400 mb-6 text-sm">Subscribe to get latest updates and offers.</p>
          <div className="flex space-x-2">
            <input 
              type="email" 
              placeholder="Email" 
              className="bg-gray-800 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 outline-none w-full"
            />
            <button className="p-3 bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors">
              <Mail size={18} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Sadhan Logistics Pvt Ltd. All rights reserved.
      </div>
    </footer>
  );
}

function SocialIcon({ icon }: any) {
  return (
    <a href="#" className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-all text-gray-400 hover:text-white">
      {icon}
    </a>
  );
}
