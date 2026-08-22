import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  Droplets,
  Calendar,
  MapPin,
  Clock,
  ShieldCheck,
  PhoneCall,
  Activity,
  ArrowRight,
  Sparkles,
  Users,
  CheckCircle,
  HelpCircle,
  Award
} from 'lucide-react';
import { api } from '../services/api';
import { StatsCounter } from '../components/StatsCounter';
import { BloodStockBarometer } from '../components/BloodStockBarometer';
import { CompatibilityMatrix } from '../components/CompatibilityMatrix';
import { EmergencyRequestModal } from '../components/EmergencyRequestModal';
import { useAuth } from '../context/AuthContext';

export const HomePage = () => {
  const navigate = useNavigate();
  const { user, role } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [selectedGroupForRequest, setSelectedGroupForRequest] = useState('');

  const fetchStats = async () => {
    try {
      const data = await api.getPublicStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to load stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    // Auto-refresh stats every 30 seconds
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenRequest = (bloodGroup = '') => {
    setSelectedGroupForRequest(bloodGroup);
    setRequestModalOpen(true);
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 lg:pt-16 lg:pb-20 bg-gradient-to-b from-rose-50/70 via-white to-slate-50 border-b border-slate-200/80">
        <div className="absolute inset-0 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:24px_24px] opacity-15"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-rose-100/90 text-rose-800 text-xs font-bold border border-rose-200 shadow-xs">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
                </span>
                <span>Real-Time Blood Bank & Emergency Grid</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
                Every Drop Counts. <br />
                <span className="bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600 bg-clip-text text-transparent">
                  Every Second Matters.
                </span>
              </h1>

              <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Connect directly with verified blood inventories, registered voluntary donors, and emergency transfusion centers in real time.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <button
                  onClick={() => handleOpenRequest()}
                  className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white font-bold text-sm rounded-xl shadow-lg shadow-rose-600/30 hover:shadow-rose-600/50 transition-all flex items-center justify-center space-x-2"
                >
                  <Droplets className="w-4 h-4 fill-white" />
                  <span>Request Blood (Emergency)</span>
                </button>

                <Link
                  to={user ? (role === 'DONOR' ? '/donor' : '/register') : '/register'}
                  className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all flex items-center justify-center space-x-2"
                >
                  <Heart className="w-4 h-4 text-rose-600" />
                  <span>Become a Blood Donor</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-slate-500">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>100% Serology Tested</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span>24/7 Rapid Dispatch</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>FDA Protocol Standard</span>
                </div>
              </div>
            </div>

            {/* Right Card: Quick Emergency Callout & Live Ticker */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-white p-6 sm:p-8 shadow-xl border border-slate-200/80">
                <div className="flex items-center justify-between border-b pb-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Activity className="w-5 h-5 text-rose-600 animate-pulse" />
                    <h3 className="font-bold text-slate-900 text-sm">Live Blood Center Status</h3>
                  </div>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                    Grid Active
                  </span>
                </div>

                {/* Quick Stock Summary Box */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                    <span className="font-semibold text-slate-700">Universal Donor (O-)</span>
                    <span className="font-bold text-rose-600">
                      {stats?.stockByGroup?.['O-']?.unitsCount ?? 2} units available
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                    <span className="font-semibold text-slate-700">Universal Recipient (AB+)</span>
                    <span className="font-bold text-emerald-600">
                      {stats?.stockByGroup?.['AB+']?.unitsCount ?? 2} units available
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                    <span className="font-semibold text-slate-700">Emergency Platelet Kits</span>
                    <span className="font-bold text-blue-600">Agitators active</span>
                  </div>
                </div>

                {/* Recent Donation Ticker */}
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center justify-between">
                    <span>Recent Voluntary Donations</span>
                    <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                  </p>
                  <div className="space-y-2">
                    {stats?.recentActivity?.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-xs py-1">
                        <div className="flex items-center space-x-2">
                          <span className="w-6 h-6 rounded-md bg-rose-100 text-rose-700 font-bold text-[10px] flex items-center justify-center">
                            {item.bloodGroup}
                          </span>
                          <span className="font-medium text-slate-700">{item.donorName}</span>
                        </div>
                        <span className="text-[10px] text-slate-400">{item.campName || 'Central Bank'}</span>
                      </div>
                    )) || (
                      <p className="text-xs text-slate-400">Loading recent activities...</p>
                    )}
                  </div>
                </div>

                {/* Emergency CTA */}
                <button
                  onClick={() => handleOpenRequest()}
                  className="w-full mt-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center space-x-2"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-rose-400" />
                  <span>Immediate Hospital Dispatch Requisition</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Statistical Data Counter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">
            Impact Metrics
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 tracking-tight">
            Our Real-Time Statistical Overview
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Constantly synchronized with all collection centers, testing labs, and partner hospitals.
          </p>
        </div>

        <StatsCounter stats={stats} loading={loading} />
      </section>

      {/* 3. Live Blood Stock Barometer Section */}
      <section id="stock" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BloodStockBarometer
          stockByGroup={stats?.stockByGroup}
          onRequestClick={(bg) => handleOpenRequest(bg)}
          onDonateClick={() => navigate('/register')}
        />
      </section>

      {/* 4. Interactive Compatibility Matrix */}
      <section id="compatibility" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CompatibilityMatrix />
      </section>

      {/* 5. Upcoming Blood Donation Camps & Drives */}
      <section id="camps" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-rose-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold text-rose-400 uppercase tracking-widest flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Community Outreach Drives
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold mt-1 tracking-tight text-white">
                Upcoming Blood Donation Camps
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Join our volunteer mobile collection drives near your area. Refreshments & certificates provided.
              </p>
            </div>

            <Link
              to="/register"
              className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-md transition-all self-start md:self-auto flex items-center space-x-2"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span>RSVP to Donate</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {stats?.upcomingCamps?.map((camp) => (
              <div
                key={camp.id}
                className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 hover:border-rose-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] bg-rose-950 text-rose-300 border border-rose-800/60 font-bold px-2 py-0.5 rounded-full">
                      {camp.status}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      Target: {camp.targetUnits} units
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white mb-2">{camp.name}</h4>
                  <p className="text-xs text-rose-300 font-medium mb-3">{camp.organizer}</p>

                  <div className="space-y-1.5 text-xs text-slate-300">
                    <div className="flex items-start space-x-2">
                      <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                      <span className="text-[11px]">{camp.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      <span className="text-[11px]">{camp.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      <span className="text-[11px]">{camp.time}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-700/60 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Helpline:</span>
                  <span className="font-semibold text-rose-300">{camp.contactPhone}</span>
                </div>
              </div>
            )) || (
              <p className="text-xs text-slate-400">No scheduled camps at the moment.</p>
            )}
          </div>
        </div>
      </section>

      {/* 6. Why Donate Blood Facts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">
            The Science of Giving
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Why Voluntary Donation Matters
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Blood cannot be manufactured. It only comes from generous heroes like you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 fill-rose-100" />
            </div>
            <h4 className="text-base font-bold text-slate-900 mb-2">1 Donation = 3 Lives Saved</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your whole blood is separated into Red Blood Cells, Platelets, and Plasma, helping three separate patients in oncology, trauma surgery, and burn recovery.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900 mb-2">Health Benefits for Donors</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Regular blood donation stimulates bone marrow to produce fresh blood cells, balances iron stores in the body, and includes a free mini-health screening (BP, Pulse, Hb).
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900 mb-2">Recognized & Rewarded</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Receive verified digital donor identification cards, life saver achievement tiers, and emergency priority credits for you and your family.
            </p>
          </div>
        </div>
      </section>

      {/* Emergency Requisition Modal */}
      <EmergencyRequestModal
        isOpen={requestModalOpen}
        onClose={() => setRequestModalOpen(false)}
        prefilledGroup={selectedGroupForRequest}
        onSuccess={() => fetchStats()}
      />
    </div>
  );
};
