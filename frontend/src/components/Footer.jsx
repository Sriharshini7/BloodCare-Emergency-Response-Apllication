import React from 'react';
import { Heart, PhoneCall, ShieldCheck, Mail, MapPin, ExternalLink, Clock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      {/* Emergency Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="bg-gradient-to-r from-rose-900/80 via-rose-800/60 to-slate-900 border border-rose-700/50 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-rose-600/30 border border-rose-500/50 flex items-center justify-center text-rose-400">
              <PhoneCall className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white tracking-tight">24/7 Critical Blood Emergency Hotline</h4>
              <p className="text-xs text-rose-200">Direct line to Central Blood Bank Dispatcher for urgent hospital transfers</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <a
              href="tel:+18005552566"
              className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-rose-600/40 transition-all flex items-center space-x-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>1-800-555-BLOOD (2566)</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800 text-sm">
        {/* LifeFlow Info */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center text-white">
              <Heart className="w-4 h-4 fill-white" />
            </div>
            <span className="text-xl font-bold text-white">Life<span className="text-rose-500">Flow</span></span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Advanced Blood Bank Information & Inventory System bridging the critical gap between voluntary blood donors, patients in need, and medical centers.
          </p>
          <div className="flex items-center space-x-2 text-xs text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>FDA & Red Cross Protocol Compliant</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Portals & Services</h5>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><a href="#stock" className="hover:text-rose-400 transition-colors">Real-time Stock Barometer</a></li>
            <li><a href="#compatibility" className="hover:text-rose-400 transition-colors">Blood Compatibility Guide</a></li>
            <li><a href="#camps" className="hover:text-rose-400 transition-colors">Upcoming Donation Drives</a></li>
            <li><a href="/register" className="hover:text-rose-400 transition-colors">Register as Voluntary Donor</a></li>
          </ul>
        </div>

        {/* Operating Hours & Address */}
        <div>
          <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Location & Hours</h5>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>100 Metro Health Plaza, Central Medical District, Suite 400</span>
            </li>
            <li className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-rose-500 shrink-0" />
              <span>Donations: 8:00 AM – 7:00 PM (Daily)</span>
            </li>
            <li className="flex items-center space-x-2 text-emerald-400 font-medium">
              <span>Emergency Dispatch: 24 Hours / 7 Days</span>
            </li>
          </ul>
        </div>

        {/* Fact Box */}
        <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700/60 text-xs">
          <h6 className="font-semibold text-rose-400 mb-2 flex items-center space-x-1">
            <span>Did You Know?</span>
          </h6>
          <p className="text-slate-300 leading-relaxed text-[11px]">
            A single whole blood donation (450ml) can be separated into red blood cells, plasma, and platelets to help save up to <strong className="text-white">3 distinct lives</strong>.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <p>© 2026 LifeFlow Blood Bank Management System. All rights reserved.</p>
        <p className="mt-2 sm:mt-0 flex items-center space-x-1">
          <span>Crafted with care for healthcare workers & donors</span>
        </p>
      </div>
    </footer>
  );
};
