import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Droplets,
  Lock,
  Mail,
  ArrowRight,
  Shield,
  Heart,
  FileText,
  Box,
  AlertCircle,
  Sparkles
} from 'lucide-react';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, quickLogin, error: authError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await login(email, password);
      // Route by role
      if (res.user.role === 'ADMIN') navigate('/admin');
      else if (res.user.role === 'STAFF') navigate('/staff');
      else if (res.user.role === 'DONOR') navigate('/donor');
      else if (res.user.role === 'PATIENT') navigate('/patient');
      else navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuick = async (role) => {
    setLoading(true);
    setError(null);
    try {
      const res = await quickLogin(role);
      if (res.user.role === 'ADMIN') navigate('/admin');
      else if (res.user.role === 'STAFF') navigate('/staff');
      else if (res.user.role === 'DONOR') navigate('/donor');
      else if (res.user.role === 'PATIENT') navigate('/patient');
      else navigate('/');
    } catch (err) {
      setError(err.message || 'Quick login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-rose-500 text-white mx-auto flex items-center justify-center shadow-lg shadow-rose-500/20">
            <Droplets className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Sign In to LifeFlow
          </h2>
          <p className="text-xs text-slate-500">
            Access your secure portal as a Donor, Patient, Staff, or Admin
          </p>
        </div>

        {/* 1-Click Quick Demo Accounts Box */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-200 shadow-xs">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-900 mb-2.5">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>1-Click Demo Logins for Fast Testing</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuick('ADMIN')}
              className="px-3 py-2 bg-white hover:bg-purple-50 text-purple-700 border border-purple-200 rounded-xl text-xs font-bold transition-all flex items-center justify-between shadow-xs hover:border-purple-300"
            >
              <span className="flex items-center space-x-1.5">
                <Shield className="w-3.5 h-3.5" />
                <span>Admin</span>
              </span>
              <span className="text-[10px] text-purple-400 font-normal">Arthur</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuick('STAFF')}
              className="px-3 py-2 bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 rounded-xl text-xs font-bold transition-all flex items-center justify-between shadow-xs hover:border-blue-300"
            >
              <span className="flex items-center space-x-1.5">
                <Box className="w-3.5 h-3.5" />
                <span>Staff</span>
              </span>
              <span className="text-[10px] text-blue-400 font-normal">Elena, RN</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuick('DONOR')}
              className="px-3 py-2 bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold transition-all flex items-center justify-between shadow-xs hover:border-emerald-300"
            >
              <span className="flex items-center space-x-1.5">
                <Heart className="w-3.5 h-3.5" />
                <span>Donor</span>
              </span>
              <span className="text-[10px] text-emerald-400 font-normal">Marcus</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuick('PATIENT')}
              className="px-3 py-2 bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-all flex items-center justify-between shadow-xs hover:border-rose-300"
            >
              <span className="flex items-center space-x-1.5">
                <FileText className="w-3.5 h-3.5" />
                <span>Patient</span>
              </span>
              <span className="text-[10px] text-rose-400 font-normal">Emily</span>
            </button>
          </div>
        </div>

        {/* Traditional Login Form */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {(error || authError) && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error || authError}</span>
              </div>
            )}

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. admin@lifeflow.org"
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white font-bold rounded-xl shadow-md shadow-rose-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
            Don't have an account yet?{' '}
            <Link to="/register" className="text-rose-600 font-bold hover:underline">
              Create New Account
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
