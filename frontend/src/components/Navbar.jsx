import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Heart,
  Droplets,
  Shield,
  Activity,
  User,
  LogOut,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  PlusCircle,
  FileText,
  Users,
  Box
} from 'lucide-react';

export const Navbar = () => {
  const { user, role, logout, quickLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoDropdownOpen, setDemoDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const handleQuickSwitch = async (targetRole) => {
    try {
      await quickLogin(targetRole);
      setDemoDropdownOpen(false);
      setMobileMenuOpen(false);
      
      // Navigate to corresponding dashboard
      if (targetRole === 'ADMIN') navigate('/admin');
      else if (targetRole === 'STAFF') navigate('/staff');
      else if (targetRole === 'DONOR') navigate('/donor');
      else if (targetRole === 'PATIENT') navigate('/patient');
    } catch (err) {
      console.error('Quick switch failed', err);
    }
  };

  const getRoleBadge = () => {
    if (!role) return null;
    const colors = {
      ADMIN: 'bg-purple-100 text-purple-800 border-purple-300',
      STAFF: 'bg-blue-100 text-blue-800 border-blue-300',
      DONOR: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      PATIENT: 'bg-rose-100 text-rose-800 border-rose-300'
    };
    return (
      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${colors[role] || 'bg-slate-100'}`}>
        {role}
      </span>
    );
  };

  const getDashboardLink = () => {
    if (role === 'ADMIN') return '/admin';
    if (role === 'STAFF') return '/staff';
    if (role === 'DONOR') return '/donor';
    if (role === 'PATIENT') return '/patient';
    return '/';
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-rose-500 flex items-center justify-center text-white shadow-md shadow-rose-500/20 group-hover:scale-105 transition-transform">
              <Droplets className="w-6 h-6 animate-pulse-slow" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900 flex items-center">
                Life<span className="text-rose-600">Flow</span>
                <span className="ml-1.5 inline-block w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white"></span>
              </span>
              <span className="text-[10px] text-slate-500 block -mt-1 font-medium tracking-wide">
                BLOOD BANK SYSTEM
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            <Link
              to="/"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === '/' ? 'text-rose-600 bg-rose-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Home & Live Stock
            </Link>

            {user && (
              <Link
                to={getDashboardLink()}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center space-x-1.5 ${
                  location.pathname === getDashboardLink() ? 'text-rose-600 bg-rose-50' : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Activity className="w-4 h-4 text-rose-500" />
                <span>My Dashboard</span>
              </Link>
            )}

            {/* Quick Demo Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDemoDropdownOpen(!demoDropdownOpen)}
                className="flex items-center space-x-1 px-3 py-1.5 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 text-amber-900 hover:border-amber-300 rounded-lg text-xs font-semibold shadow-xs transition-all"
                title="Quick Demo Role Switcher"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Demo Switcher</span>
                <ChevronDown className="w-3 h-3 ml-0.5 text-amber-600" />
              </button>

              {demoDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                    Switch Test Account
                  </div>
                  <button
                    onClick={() => handleQuickSwitch('ADMIN')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-purple-50 hover:text-purple-700 flex items-center justify-between"
                  >
                    <span className="flex items-center space-x-2">
                      <Shield className="w-3.5 h-3.5 text-purple-600" />
                      <span>Admin (Arthur)</span>
                    </span>
                    <span className="text-[10px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded">Full CRUD</span>
                  </button>
                  <button
                    onClick={() => handleQuickSwitch('STAFF')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 flex items-center justify-between"
                  >
                    <span className="flex items-center space-x-2">
                      <Box className="w-3.5 h-3.5 text-blue-600" />
                      <span>Staff (Elena, RN)</span>
                    </span>
                    <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">Inventory</span>
                  </button>
                  <button
                    onClick={() => handleQuickSwitch('DONOR')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 flex items-center justify-between"
                  >
                    <span className="flex items-center space-x-2">
                      <Heart className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Donor (Marcus)</span>
                    </span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded">Donor Card</span>
                  </button>
                  <button
                    onClick={() => handleQuickSwitch('PATIENT')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-rose-50 hover:text-rose-700 flex items-center justify-between"
                  >
                    <span className="flex items-center space-x-2">
                      <FileText className="w-3.5 h-3.5 text-rose-600" />
                      <span>Patient (Emily)</span>
                    </span>
                    <span className="text-[10px] bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded">History</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* User Profile / Auth Action Gate */}
          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-2 pl-2 pr-3 py-1.5 rounded-full border border-slate-200 hover:border-rose-300 hover:bg-slate-50 transition-all text-left"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-rose-500 to-rose-600 text-white flex items-center justify-center font-bold text-xs shadow-inner">
                    {user.name.charAt(0)}
                  </div>
                  <div className="leading-tight">
                    <span className="text-xs font-semibold text-slate-800 block truncate max-w-[120px]">
                      {user.name}
                    </span>
                    {getRoleBadge()}
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-semibold text-slate-800">{user.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                      <p className="text-[11px] text-rose-600 font-medium mt-1">Blood Group: {user.bloodGroup || 'Not specified'}</p>
                    </div>

                    <Link
                      to={getDashboardLink()}
                      onClick={() => setUserDropdownOpen(false)}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center space-x-2"
                    >
                      <Activity className="w-4 h-4 text-slate-500" />
                      <span>{role} Dashboard</span>
                    </Link>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                        navigate('/');
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 flex items-center space-x-2 border-t border-slate-100"
                    >
                      <LogOut className="w-4 h-4 text-rose-600" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-rose-600 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white text-xs font-semibold rounded-lg shadow-sm shadow-rose-500/30 hover:shadow-rose-500/50 transition-all flex items-center space-x-1.5"
                >
                  <Heart className="w-3.5 h-3.5 fill-white" />
                  <span>Register / Donate</span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-2">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Home & Live Stock
          </Link>
          {user && (
            <Link
              to={getDashboardLink()}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-rose-600 bg-rose-50"
            >
              My Dashboard ({role})
            </Link>
          )}

          <div className="pt-2 border-t border-slate-100">
            <p className="px-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Quick Role Demo
            </p>
            <div className="grid grid-cols-2 gap-1.5 px-3">
              <button
                onClick={() => handleQuickSwitch('ADMIN')}
                className="px-2.5 py-1.5 text-xs bg-purple-50 text-purple-700 font-medium rounded-md text-left"
              >
                👑 Admin
              </button>
              <button
                onClick={() => handleQuickSwitch('STAFF')}
                className="px-2.5 py-1.5 text-xs bg-blue-50 text-blue-700 font-medium rounded-md text-left"
              >
                🏥 Staff
              </button>
              <button
                onClick={() => handleQuickSwitch('DONOR')}
                className="px-2.5 py-1.5 text-xs bg-emerald-50 text-emerald-700 font-medium rounded-md text-left"
              >
                🩸 Donor
              </button>
              <button
                onClick={() => handleQuickSwitch('PATIENT')}
                className="px-2.5 py-1.5 text-xs bg-rose-50 text-rose-700 font-medium rounded-md text-left"
              >
                📋 Patient
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col space-y-2">
            {user ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                  navigate('/');
                }}
                className="w-full text-center px-4 py-2 text-xs font-semibold text-rose-600 bg-rose-50 rounded-lg"
              >
                Sign Out ({user.name})
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center px-4 py-2 text-xs font-semibold text-white bg-rose-600 rounded-lg shadow-sm"
                >
                  Register / Become a Donor
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
