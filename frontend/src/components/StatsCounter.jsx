import React from 'react';
import { Heart, Droplets, Users, CheckCircle2, ShieldCheck, Activity } from 'lucide-react';

export const StatsCounter = ({ stats, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="h-28 bg-slate-200/60 rounded-2xl"></div>
        ))}
      </div>
    );
  }

  const items = [
    {
      label: 'Units Available in Stock',
      value: stats?.totalAvailableUnits ?? 14,
      suffix: 'Bags',
      icon: Droplets,
      color: 'from-rose-500 to-rose-600',
      bgLight: 'bg-rose-50 border-rose-100',
      textAccent: 'text-rose-600',
      desc: 'Tested & quarantined ready'
    },
    {
      label: 'Registered Donors',
      value: stats?.totalDonors ?? 4,
      suffix: 'Heroes',
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      bgLight: 'bg-blue-50 border-blue-100',
      textAccent: 'text-blue-600',
      desc: 'Active registered lifesavers'
    },
    {
      label: 'Estimated Lives Saved',
      value: stats?.livesSaved ?? 42,
      suffix: 'Lives',
      icon: Heart,
      color: 'from-emerald-500 to-emerald-600',
      bgLight: 'bg-emerald-50 border-emerald-100',
      textAccent: 'text-emerald-600',
      desc: 'Through timely transfusions'
    },
    {
      label: 'Emergency Requests Fulfilled',
      value: stats?.fulfilledRequests ?? 8,
      suffix: 'Delivered',
      icon: CheckCircle2,
      color: 'from-purple-500 to-purple-600',
      bgLight: 'bg-purple-50 border-purple-100',
      textAccent: 'text-purple-600',
      desc: '100% verified dispatched'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {items.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={idx}
            className={`relative overflow-hidden rounded-2xl p-5 border bg-white shadow-sm hover:shadow-md transition-all group`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {item.label}
              </span>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-tr ${item.color} text-white shadow-sm group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-4 flex items-baseline space-x-2">
              <span className={`text-3xl lg:text-4xl font-extrabold tracking-tight ${item.textAccent}`}>
                {item.value}
              </span>
              <span className="text-xs font-medium text-slate-400">
                {item.suffix}
              </span>
            </div>

            <p className="text-[11px] text-slate-400 mt-2 flex items-center space-x-1">
              <Activity className="w-3 h-3 text-slate-300" />
              <span>{item.desc}</span>
            </p>
          </div>
        );
      })}
    </div>
  );
};
