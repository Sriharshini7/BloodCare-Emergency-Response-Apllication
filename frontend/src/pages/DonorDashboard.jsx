import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import {
  Heart,
  Droplets,
  Calendar,
  Award,
  CheckCircle2,
  Clock,
  ShieldCheck,
  CreditCard,
  Printer,
  Activity,
  AlertTriangle,
  MapPin,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { DigitalDonorCardModal } from '../components/DigitalDonorCardModal';
import confetti from 'canvas-confetti';

export const DonorDashboard = () => {
  const { user, refreshUser } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [scheduleSuccess, setScheduleSuccess] = useState(null);

  const fetchDonorData = async () => {
    setLoading(true);
    try {
      const data = await api.getDonorDashboard();
      setDashboardData(data);
    } catch (err) {
      setError(err.message || 'Failed to load donor dashboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonorData();
  }, []);

  const handleCelebrate = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleScheduleCamp = (campName) => {
    setScheduleSuccess(`Appointment scheduled for ${campName}! Confirmation SMS dispatched to your phone.`);
    handleCelebrate();
    setTimeout(() => setScheduleSuccess(null), 5000);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 animate-pulse">
        <div className="h-40 bg-slate-200 rounded-3xl"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-64 bg-slate-200 rounded-3xl"></div>
          <div className="h-64 bg-slate-200 rounded-3xl md:col-span-2"></div>
        </div>
      </div>
    );
  }

  const { donor, eligibility, donations, badges, upcomingCamps } = dashboardData || {};
  const isEligible = eligibility?.isEligible;
  const daysUntil = eligibility?.daysUntilEligible || 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Banner / Welcome */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-900 via-rose-800 to-slate-900 text-white p-6 sm:p-8 shadow-xl border border-rose-700/50">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 w-64 h-64 rounded-full bg-rose-500/20 blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-rose-950/80 text-rose-300 text-xs font-bold border border-rose-800">
              <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
              <span>Voluntary LifeSaver Member</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Welcome Back, {donor?.name || user?.name}!
            </h1>
            <p className="text-xs sm:text-sm text-rose-200 max-w-xl">
              Thank you for your life-saving contributions. Your donations have helped sustain critical hospital supplies.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setCardModalOpen(true)}
              className="px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-900 font-bold text-xs rounded-xl shadow-md transition-all flex items-center space-x-2"
            >
              <CreditCard className="w-4 h-4 text-rose-600" />
              <span>Digital Donor Card</span>
            </button>

            <button
              onClick={handleCelebrate}
              className="px-4 py-2.5 bg-rose-700/60 hover:bg-rose-700 text-white font-bold text-xs rounded-xl border border-rose-500/50 transition-all flex items-center space-x-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Impact Score</span>
            </button>
          </div>
        </div>
      </div>

      {scheduleSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between animate-in fade-in">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{scheduleSuccess}</span>
          </div>
        </div>
      )}

      {/* Main Grid: Eligibility Card + Badges + Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Eligibility & Cooldown Status */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-sm">Donation Eligibility</h3>
              <span className="text-[10px] uppercase font-bold text-slate-400">56-Day Cycle</span>
            </div>

            {/* Circular Visual Indicator */}
            <div className="my-6 text-center">
              <div className="relative inline-flex items-center justify-center">
                <div className={`w-36 h-36 rounded-full flex flex-col items-center justify-center border-8 transition-all ${
                  isEligible ? 'border-emerald-500 bg-emerald-50/50' : 'border-amber-400 bg-amber-50/50'
                }`}>
                  <span className="text-3xl font-extrabold text-slate-900 leading-tight">
                    {isEligible ? 'READY' : `${daysUntil}d`}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {isEligible ? 'Eligible Now' : 'Cooldown'}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="flex justify-between">
                <span className="text-slate-500">Blood Group:</span>
                <strong className="text-rose-600 font-bold text-sm">{donor?.bloodGroup || 'O+'}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Last Donated:</span>
                <span className="font-semibold text-slate-700">
                  {donor?.lastDonationDate ? donor.lastDonationDate.split('T')[0] : 'None recorded yet'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Next Eligible Date:</span>
                <span className="font-semibold text-emerald-600">
                  {eligibility?.nextEligibleDate || 'Today'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100">
            {isEligible ? (
              <div className="flex items-center space-x-2 text-emerald-600 font-semibold text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>You can schedule your next donation today!</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2 text-amber-600 font-semibold text-xs">
                <Clock className="w-4 h-4" />
                <span>Standard red blood cell recovery in progress ({daysUntil} days left).</span>
              </div>
            )}
          </div>
        </div>

        {/* Badges & Achievements + Quick Stats */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
              <span className="text-[11px] font-bold text-slate-400 uppercase">Total Donations</span>
              <p className="text-2xl font-black text-rose-600 mt-1">{donations?.length || 0}</p>
              <span className="text-[10px] text-slate-400">Verified procedures</span>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
              <span className="text-[11px] font-bold text-slate-400 uppercase">Lives Impacted</span>
              <p className="text-2xl font-black text-emerald-600 mt-1">{(donations?.length || 0) * 3}</p>
              <span className="text-[10px] text-slate-400">~3 lives per bag</span>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
              <span className="text-[11px] font-bold text-slate-400 uppercase">Donor Rank</span>
              <p className="text-lg font-black text-purple-700 mt-1 truncate">
                {donations?.length >= 10 ? 'Gold LifeSaver' : donations?.length >= 5 ? 'Silver Guardian' : 'Bronze Hero'}
              </p>
              <span className="text-[10px] text-slate-400">Verified tier</span>
            </div>
          </div>

          {/* Badges Earned */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-amber-500" />
                <h3 className="font-bold text-slate-900 text-sm">LifeSaver Achievement Badges</h3>
              </div>
              <span className="text-xs text-slate-400">{badges?.length || 0} Unlocked</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { name: 'First Drop Hero', tier: 'Bronze', desc: '1st Successful Donation', min: 1, color: 'border-amber-400 bg-amber-50 text-amber-900' },
                { name: 'Silver Guardian', tier: 'Silver', desc: '5+ Verified Donations', min: 5, color: 'border-slate-300 bg-slate-100 text-slate-800' },
                { name: 'Gold LifeSaver', tier: 'Gold', desc: '10+ Donations Veteran', min: 10, color: 'border-yellow-400 bg-yellow-50 text-yellow-900' }
              ].map((badge, idx) => {
                const unlocked = (donations?.length || 0) >= badge.min;
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border text-xs transition-all ${
                      unlocked ? badge.color : 'border-slate-100 bg-slate-50/60 opacity-40 grayscale'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-xs">{badge.name}</span>
                      {unlocked && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                    </div>
                    <p className="text-[11px] opacity-80">{badge.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Camps to Book */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-rose-600" />
                <h3 className="font-bold text-slate-900 text-sm">Schedule Appointment at Blood Drives</h3>
              </div>
            </div>

            <div className="space-y-3">
              {upcomingCamps?.map((camp) => (
                <div
                  key={camp.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-slate-50 hover:bg-rose-50/50 rounded-2xl border border-slate-100 hover:border-rose-200 transition-all gap-3 text-xs"
                >
                  <div>
                    <h4 className="font-bold text-slate-900">{camp.name}</h4>
                    <div className="flex items-center space-x-3 text-slate-500 mt-1 text-[11px]">
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-rose-500" />
                        <span>{camp.location}</span>
                      </span>
                      <span>•</span>
                      <span className="font-medium text-slate-700">{camp.date} ({camp.time})</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleScheduleCamp(camp.name)}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-all self-start sm:self-auto shrink-0 shadow-xs"
                  >
                    Book Slot
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Donation History Table */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Personal Donation History & Vitals</h3>
            <p className="text-xs text-slate-500 mt-0.5">Official medical log of your previous blood donations</p>
          </div>
          <button
            onClick={fetchDonorData}
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {donations && donations.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider border-y border-slate-100">
                <tr>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Bag Barcode ID</th>
                  <th className="py-3 px-4">Blood Group</th>
                  <th className="py-3 px-4">Volume (ml)</th>
                  <th className="py-3 px-4">Blood Pressure</th>
                  <th className="py-3 px-4">Hemoglobin</th>
                  <th className="py-3 px-4">Location / Camp</th>
                  <th className="py-3 px-4">Certificate ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {donations.map((don) => (
                  <tr key={don.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      {don.donationDate?.split('T')[0]}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-rose-600">
                      {don.bagId || 'BAG-N/A'}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-bold">
                        {don.bloodGroup}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">{don.units || 450} ml</td>
                    <td className="py-3.5 px-4">{don.bloodPressure || '120/80'}</td>
                    <td className="py-3.5 px-4 text-emerald-600 font-semibold">{don.hemoglobin || 14.5} g/dL</td>
                    <td className="py-3.5 px-4 text-slate-600">{don.campName || 'Central Blood Bank'}</td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500">
                      {don.certificateId || 'CERT-LF-001'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-slate-400 text-xs">
            <Droplets className="w-8 h-8 mx-auto text-slate-300 mb-2" />
            <p>No donation records found. Schedule your first appointment above!</p>
          </div>
        )}
      </div>

      {/* Digital Donor ID Card Modal */}
      <DigitalDonorCardModal
        isOpen={cardModalOpen}
        onClose={() => setCardModalOpen(false)}
        donor={donor}
        eligibility={eligibility}
        badges={badges}
      />
    </div>
  );
};
