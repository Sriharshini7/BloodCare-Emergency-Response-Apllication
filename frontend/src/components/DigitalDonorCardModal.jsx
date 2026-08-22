import React from 'react';
import { X, Printer, Droplets, ShieldCheck, QrCode, Award, Heart } from 'lucide-react';

export const DigitalDonorCardModal = ({ isOpen, onClose, donor, eligibility, badges }) => {
  if (!isOpen || !donor) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-md w-full max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between shrink-0 no-print">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-bold text-slate-800">Official Voluntary Donor Card</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Card Body */}
        <div className="p-6 printable-card overflow-y-auto flex-1">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900 text-white p-6 shadow-xl border border-rose-800/40">
            {/* Background watermarks */}
            <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-48 h-48 rounded-full bg-rose-600/20 blur-2xl pointer-events-none"></div>
            <Droplets className="absolute -right-4 -bottom-4 w-32 h-32 text-rose-500/10 pointer-events-none" />

            {/* Top Brand Bar */}
            <div className="flex items-center justify-between border-b border-rose-800/50 pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-rose-600 flex items-center justify-center text-white shadow-sm">
                  <Heart className="w-4 h-4 fill-white" />
                </div>
                <div>
                  <span className="text-sm font-extrabold tracking-tight">LifeFlow</span>
                  <span className="text-[9px] text-rose-300 block -mt-0.5 uppercase tracking-widest font-semibold">
                    Donor Identity
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-1 text-[10px] text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-700/50">
                <ShieldCheck className="w-3 h-3" />
                <span>Verified Hero</span>
              </div>
            </div>

            {/* Donor Main Details */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Donor Name</span>
                <h4 className="text-lg font-bold text-white tracking-tight">{donor.name}</h4>
                <p className="text-[11px] text-rose-200 mt-0.5">ID: {donor.id || 'usr-donor-01'}</p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-rose-600 to-rose-500 flex flex-col items-center justify-center text-white shadow-lg shadow-rose-600/50">
                <span className="text-[9px] font-semibold text-rose-200">TYPE</span>
                <span className="text-xl font-black leading-none">{donor.bloodGroup || 'O+'}</span>
              </div>
            </div>

            {/* Vitals Grid */}
            <div className="grid grid-cols-3 gap-2 bg-slate-800/60 rounded-xl p-3 border border-slate-700/50 text-[11px] mb-4">
              <div>
                <span className="text-slate-400 block text-[9px] uppercase">Gender / Age</span>
                <span className="font-semibold text-slate-200">{donor.gender || 'M'}, {donor.age || '29'}y</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[9px] uppercase">Donations</span>
                <span className="font-semibold text-emerald-400">{donor.totalDonations || 0} times</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[9px] uppercase">Status</span>
                <span className="font-semibold text-rose-300">
                  {eligibility?.isEligible ? 'Eligible Now' : `${eligibility?.daysUntilEligible}d cooldown`}
                </span>
              </div>
            </div>

            {/* QR Code Simulation & Emergency Callout */}
            <div className="flex items-center justify-between pt-2 border-t border-rose-900/50 text-[9px] text-slate-400">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-white p-1 rounded-lg">
                  <svg viewBox="0 0 24 24" className="w-full h-full text-slate-900 fill-current">
                    <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14 2h2v4h-2v-4zm-4-2h2v2h-2v-2zm2 0h4v2h-4v-2zm-2 4h2v2h-2v-2zm4 0h2v2h-2v-2zM5 5h2v2H5V5zm12 0h2v2h-2V5zM5 17h2v2H5v-2z"/>
                  </svg>
                </div>
                <div>
                  <span className="text-slate-300 font-semibold block">Scan for Digital Verification</span>
                  <span>Emergency Blood Registry</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-rose-400 font-bold block">1-800-555-BLOOD</span>
                <span>LifeFlow Central Net</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end space-x-3 shrink-0 no-print">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-xl"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-sm flex items-center space-x-2"
          >
            <Printer className="w-4 h-4" />
            <span>Print Donor ID Card</span>
          </button>
        </div>
      </div>
    </div>
  );
};
