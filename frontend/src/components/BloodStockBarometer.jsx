import React from 'react';
import { Droplets, AlertTriangle, CheckCircle2, TrendingDown, ArrowUpRight, Heart, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const BloodStockBarometer = ({ stockByGroup, onRequestClick, onDonateClick }) => {
  const navigate = useNavigate();
  const { user, role } = useAuth();
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const getStatusBadge = (status, count) => {
    if (count === 0 || status === 'CRITICAL_SHORTAGE') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-200 animate-pulse">
          <AlertTriangle className="w-3 h-3 mr-1 text-rose-600" />
          Critical Shortage
        </span>
      );
    }
    if (status === 'LOW' || count <= 1) {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-100 text-amber-800 border border-amber-200">
          <TrendingDown className="w-3 h-3 mr-1 text-amber-600" />
          Low Stock
        </span>
      );
    }
    if (status === 'WELL_STOCKED') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
          <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600" />
          Well Stocked
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-100 text-blue-800 border border-blue-200">
        <CheckCircle2 className="w-3 h-3 mr-1 text-blue-600" />
        Available
      </span>
    );
  };

  const getFillPercentage = (count) => {
    // scale 0 to 5+ units
    const maxScale = 5;
    return Math.min(100, Math.round((count / maxScale) * 100));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Live Blood Stock Inventory</h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real-time verified blood reserves across all major groups. Updated in real-time.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs font-medium text-slate-600">
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span>Well Stocked</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span>Low</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            <span>Critical</span>
          </div>
        </div>
      </div>

      {/* 8 Blood Groups Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
        {bloodGroups.map((bg) => {
          const item = stockByGroup?.[bg] || { bloodGroup: bg, unitsCount: 0, status: 'CRITICAL_SHORTAGE', volumeMl: 0 };
          const count = item.unitsCount || 0;
          const fill = getFillPercentage(count);
          const isCritical = count === 0;

          return (
            <div
              key={bg}
              className={`relative overflow-hidden rounded-2xl border p-4 transition-all duration-300 flex flex-col justify-between ${
                isCritical
                  ? 'bg-rose-50/50 border-rose-200 shadow-xs ring-1 ring-rose-300/40'
                  : count <= 1
                  ? 'bg-amber-50/40 border-amber-200/80'
                  : 'bg-white border-slate-200 hover:border-rose-300 shadow-xs hover:shadow-md'
              }`}
            >
              {/* Blood Group Header */}
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-600 to-rose-700 text-white flex items-center justify-center font-extrabold text-base shadow-sm">
                  {bg}
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-slate-900 block leading-tight">
                    {count}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {count === 1 ? 'unit' : 'units'}
                  </span>
                </div>
              </div>

              {/* Visual Tube/Fill Bar */}
              <div className="my-3">
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      count === 0
                        ? 'w-0 bg-transparent'
                        : count <= 1
                        ? 'bg-amber-500'
                        : 'bg-rose-600'
                    }`}
                    style={{ width: `${Math.max(fill, count > 0 ? 15 : 0)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1 font-medium">
                  <span>{item.volumeMl || count * 450} ml</span>
                  <span>{fill}%</span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="mb-3">
                {getStatusBadge(item.status, count)}
              </div>

              {/* Quick Action Button */}
              <button
                onClick={() => onRequestClick ? onRequestClick(bg) : null}
                className="w-full mt-auto py-1.5 px-2 bg-slate-50 hover:bg-rose-50 hover:text-rose-600 border border-slate-200 hover:border-rose-200 rounded-lg text-[11px] font-semibold text-slate-700 transition-colors flex items-center justify-center space-x-1"
              >
                <span>Request {bg}</span>
                <ArrowUpRight className="w-3 h-3 text-slate-400" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
