
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Clock } from 'lucide-react';
import { CLINIC_INFO } from '@/src/constants';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-sky-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="font-bold text-xl text-white">Sudantika</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Providing modern, compassionate dental care for families in New Delhi. Your smile is our priority.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-sky-500 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-sky-500 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-sky-500 transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-sky-500 transition-colors">About Us</Link></li>
              <li><Link to="/team" className="hover:text-sky-500 transition-colors">Our Team</Link></li>
              <li><Link to="/blogs" className="hover:text-sky-500 transition-colors">Health Blogs</Link></li>
              <li><Link to="/appointment" className="hover:text-sky-500 transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold text-lg">Opening Hours</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Mon - Sat</p>
                  <p className="text-slate-400">{CLINIC_INFO.hours.weekdays}</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Sunday</p>
                  <p className="text-slate-400">{CLINIC_INFO.hours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold text-lg">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-sky-500 shrink-0" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-sky-500 shrink-0" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="hover:text-sky-500 transition-colors">{CLINIC_INFO.phone}</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-sky-500 shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-sky-500 transition-colors">{CLINIC_INFO.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Sudantika Family Dentistry. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
