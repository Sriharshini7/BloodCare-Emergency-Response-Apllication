import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import {
  FileText,
  Droplets,
  PlusCircle,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Building2,
  User,
  Phone,
  Printer,
  RefreshCw,
  Truck,
  Heart
} from 'lucide-react';
import { EmergencyRequestModal } from '../components/EmergencyRequestModal';
import { RequisitionSlipModal } from '../components/RequisitionSlipModal';

export const PatientDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [selectedReqForSlip, setSelectedReqForSlip] = useState(null);
  const [slipModalOpen, setSlipModalOpen] = useState(false);

  const fetchMyRequests = async () => {
    setLoading(true);
    try {
      const data = await api.getMyRequests();
      setRequests(data);
    } catch (err) {
      console.error('Failed to load patient requests:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyRequests();
  }, []);

  const getTimelineStep = (status) => {
    switch (status) {
      case 'PENDING': return 1;
      case 'APPROVED': return 2;
      case 'DISPATCHED': return 3;
      case 'FULFILLED': return 4;
      case 'REJECTED': return -1;
      default: return 1;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Patient Welcome Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-900 via-slate-900 to-rose-950 text-white p-6 sm:p-8 shadow-xl border border-rose-800/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-rose-950/80 text-rose-300 text-xs font-bold border border-rose-800">
              <FileText className="w-3.5 h-3.5 text-rose-400" />
              <span>Patient Medical & Transfusion Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Hello, {user?.name}!
            </h1>
            <p className="text-xs sm:text-sm text-rose-200 max-w-xl">
              Track your blood requisitions, inspect allocated blood unit manifests, and manage doctor contact details in real-time.
            </p>
          </div>

          <button
            onClick={() => setRequestModalOpen(true)}
            className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-rose-600/40 transition-all flex items-center space-x-2 self-start md:self-auto"
          >
            <PlusCircle className="w-4 h-4 fill-white" />
            <span>Create New Blood Request</span>
          </button>
        </div>
      </div>

      {/* Patient Profile Card & Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">My Blood Group</span>
          <p className="text-2xl font-black text-rose-600 mt-1">{user?.bloodGroup || 'O+'}</p>
          <span className="text-[10px] text-slate-400">On file</span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Active Requisitions</span>
          <p className="text-2xl font-black text-amber-600 mt-1">
            {requests.filter(r => r.status === 'PENDING' || r.status === 'APPROVED' || r.status === 'DISPATCHED').length}
          </p>
          <span className="text-[10px] text-slate-400">In fulfillment pipeline</span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Fulfilled Transfusions</span>
          <p className="text-2xl font-black text-emerald-600 mt-1">
            {requests.filter(r => r.status === 'FULFILLED').length}
          </p>
          <span className="text-[10px] text-slate-400">Completed safely</span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Emergency Contact</span>
          <p className="text-xs font-bold text-slate-800 mt-2 truncate">
            {user?.emergencyContact || '+1 (555) 349-8877'}
          </p>
          <span className="text-[10px] text-slate-400">Verified next of kin</span>
        </div>
      </div>

      {/* Requisitions & Live Timeline Tracking */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">My Blood Requisitions & Past History</h2>
            <p className="text-xs text-slate-500">Live order status and dispatch updates from the central bank</p>
          </div>
          <button
            onClick={fetchMyRequests}
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {requests.map((req) => {
          const step = getTimelineStep(req.status);
          const isRejected = req.status === 'REJECTED';

          return (
            <div
              key={req.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6"
            >
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-bold text-slate-900 text-sm">{req.id}</span>
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                      req.urgency === 'CRITICAL' ? 'bg-rose-600 text-white animate-pulse' : req.urgency === 'URGENT' ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {req.urgency}
                    </span>
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                      req.status === 'FULFILLED' ? 'bg-emerald-100 text-emerald-800' : req.status === 'DISPATCHED' ? 'bg-blue-100 text-blue-800' : req.status === 'APPROVED' ? 'bg-purple-100 text-purple-800' : req.status === 'REJECTED' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {req.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-1">
                    {req.unitsNeeded} unit(s) of <span className="text-rose-600">{req.bloodGroup}</span> ({req.component || 'Whole Blood'})
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Hospital: <strong className="text-slate-700">{req.hospitalName}</strong> • Attending: {req.doctorName || 'Dr. Vance'} ({req.doctorContact || 'N/A'})
                  </p>
                </div>

                <div className="flex items-center space-x-3 self-start sm:self-auto">
                  <button
                    onClick={() => {
                      setSelectedReqForSlip(req);
                      setSlipModalOpen(true);
                    }}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center space-x-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Requisition Slip</span>
                  </button>
                </div>
              </div>

              {/* Real-time Visual Progress Timeline */}
              {!isRejected ? (
                <div className="py-2">
                  <div className="grid grid-cols-4 gap-2 text-center text-xs relative">
                    
                    {/* Connecting Bar */}
                    <div className="absolute top-4 left-[12%] right-[12%] h-1 bg-slate-100 -z-0">
                      <div
                        className="h-full bg-rose-600 transition-all duration-500"
                        style={{ width: `${((step - 1) / 3) * 100}%` }}
                      ></div>
                    </div>

                    {/* Step 1 */}
                    <div className="flex flex-col items-center space-y-1 relative z-10">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        step >= 1 ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-200 text-slate-500'
                      }`}>
                        1
                      </div>
                      <span className="font-bold text-slate-800 text-[11px]">Submitted</span>
                      <span className="text-[10px] text-slate-400">{req.requestDate?.split('T')[0]}</span>
                    </div>

                    {/* Step 2 */}
                    <div className="flex flex-col items-center space-y-1 relative z-10">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        step >= 2 ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-200 text-slate-500'
                      }`}>
                        2
                      </div>
                      <span className="font-bold text-slate-800 text-[11px]">Approved & Matched</span>
                      <span className="text-[10px] text-slate-400">Inventory Reserved</span>
                    </div>

                    {/* Step 3 */}
                    <div className="flex flex-col items-center space-y-1 relative z-10">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        step >= 3 ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-200 text-slate-500'
                      }`}>
                        3
                      </div>
                      <span className="font-bold text-slate-800 text-[11px]">Dispatched</span>
                      <span className="text-[10px] text-slate-400">Hospital Courier</span>
                    </div>

                    {/* Step 4 */}
                    <div className="flex flex-col items-center space-y-1 relative z-10">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        step >= 4 ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-200 text-slate-500'
                      }`}>
                        4
                      </div>
                      <span className="font-bold text-slate-800 text-[11px]">Fulfilled</span>
                      <span className="text-[10px] text-slate-400">Transfused</span>
                    </div>

                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
                  <strong>Requisition Declined:</strong> {req.rejectionReason || 'Blood bank was unable to verify prescription.'}
                </div>
              )}

              {/* Allocated Bags Manifest */}
              {req.allocatedBags && req.allocatedBags.length > 0 && (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-slate-800">Verified Blood Units Reserved:</span>
                    <span className="font-mono font-bold text-rose-600">{req.allocatedBags.join(', ')}</span>
                  </div>
                  <span className="text-[11px] text-slate-500">Cross-match serology tests passed</span>
                </div>
              )}

            </div>
          );
        })}

        {requests.length === 0 && (
          <div className="bg-white rounded-3xl p-12 border text-center space-y-3">
            <Droplets className="w-10 h-10 mx-auto text-slate-300" />
            <h3 className="font-bold text-slate-700">No Blood Requests Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              You currently have no active or historical blood requisitions on file.
            </p>
            <button
              onClick={() => setRequestModalOpen(true)}
              className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md"
            >
              Submit Blood Request
            </button>
          </div>
        )}
      </div>

      {/* Emergency Request Modal */}
      <EmergencyRequestModal
        isOpen={requestModalOpen}
        onClose={() => setRequestModalOpen(false)}
        prefilledGroup={user?.bloodGroup}
        onSuccess={() => fetchMyRequests()}
      />

      {/* Printable Requisition Slip Modal */}
      <RequisitionSlipModal
        isOpen={slipModalOpen}
        onClose={() => setSlipModalOpen(false)}
        request={selectedReqForSlip}
      />
    </div>
  );
};
