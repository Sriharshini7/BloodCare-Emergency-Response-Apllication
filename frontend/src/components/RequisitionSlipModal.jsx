import React from 'react';
import { X, Printer, Droplets, Building2, User, Phone, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';

export const RequisitionSlipModal = ({ isOpen, onClose, request }) => {
  if (!isOpen || !request) return null;

  const handlePrint = () => {
    window.print();
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'FULFILLED':
        return <span className="bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full text-xs font-bold">Fulfilled & Transfused</span>;
      case 'DISPATCHED':
        return <span className="bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full text-xs font-bold">Dispatched / En Route</span>;
      case 'APPROVED':
        return <span className="bg-purple-100 text-purple-800 px-2.5 py-1 rounded-full text-xs font-bold">Approved & Reserved</span>;
      case 'REJECTED':
        return <span className="bg-rose-100 text-rose-800 px-2.5 py-1 rounded-full text-xs font-bold">Requisition Declined</span>;
      default:
        return <span className="bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full text-xs font-bold">Pending Screening</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between shrink-0 no-print">
          <h3 className="text-sm font-bold text-slate-800">Blood Requisition Invoice & Manifest</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Requisition Slip Body */}
        <div className="p-6 printable-card text-xs space-y-4 overflow-y-auto flex-1">
          
          {/* Header Banner */}
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-rose-600 flex items-center justify-center text-white font-bold">
                  <Droplets className="w-4 h-4" />
                </div>
                <span className="text-base font-bold text-slate-900">LifeFlow Blood Bank System</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Official Blood Component Allocation Slip</p>
            </div>
            <div className="text-right">
              <span className="font-mono text-[11px] font-bold text-slate-700 block">ID: {request.id}</span>
              <span className="text-[10px] text-slate-400">Date: {request.requestDate?.split('T')[0] || new Date().toISOString().split('T')[0]}</span>
            </div>
          </div>

          {/* Status & Priority Ribbon */}
          <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div>
              <span className="text-[10px] uppercase text-slate-400 font-bold block">Status</span>
              <div className="mt-1">{getStatusBadge(request.status)}</div>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase text-slate-400 font-bold block">Urgency</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                request.urgency === 'CRITICAL' ? 'bg-rose-600 text-white' : request.urgency === 'URGENT' ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-700'
              }`}>
                {request.urgency}
              </span>
            </div>
          </div>

          {/* Patient and Hospital Grid */}
          <div className="grid grid-cols-2 gap-4 border p-4 rounded-xl">
            <div>
              <span className="text-[10px] uppercase text-slate-400 font-bold block mb-1">Patient Information</span>
              <p className="font-bold text-slate-900 text-sm">{request.patientName}</p>
              <p className="text-slate-500 text-[11px] mt-0.5">Required Group: <strong className="text-rose-600 font-bold">{request.bloodGroup}</strong></p>
              <p className="text-slate-500 text-[11px]">Units Requested: {request.unitsNeeded} Bag(s)</p>
              <p className="text-slate-500 text-[11px]">Component: {request.component || 'Whole Blood'}</p>
            </div>

            <div>
              <span className="text-[10px] uppercase text-slate-400 font-bold block mb-1">Hospital / Medical Center</span>
              <p className="font-bold text-slate-900">{request.hospitalName}</p>
              <p className="text-slate-500 text-[11px] mt-0.5">Doctor: {request.doctorName || 'Attending Physician'}</p>
              <p className="text-slate-500 text-[11px]">Contact: {request.doctorContact || 'N/A'}</p>
            </div>
          </div>

          {/* Allocated Blood Bags Details */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-slate-50 px-4 py-2 border-b font-bold text-slate-700 text-[11px] flex justify-between">
              <span>Allocated Blood Bag Manifest</span>
              <span>Matched Inventory</span>
            </div>
            <div className="p-4">
              {request.allocatedBags && request.allocatedBags.length > 0 ? (
                <div className="space-y-2">
                  {request.allocatedBags.map((bagId, i) => (
                    <div key={i} className="flex items-center justify-between bg-emerald-50 text-emerald-900 p-2.5 rounded-lg border border-emerald-200">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span className="font-mono font-bold">{bagId}</span>
                      </div>
                      <span className="text-[10px] bg-emerald-200/80 px-2 py-0.5 rounded font-semibold">
                        Group {request.bloodGroup} • Tested Safe
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400 italic text-[11px] text-center py-2">
                  No inventory bags assigned yet. Requisition is awaiting lab matching.
                </p>
              )}
            </div>
          </div>

          {/* Notes */}
          {request.notes && (
            <div className="p-3 bg-slate-50 rounded-xl text-slate-600 text-[11px]">
              <strong className="block text-slate-700 mb-0.5">Clinical Remarks:</strong>
              {request.notes}
            </div>
          )}

          {/* Verification stamp footer */}
          <div className="pt-3 border-t flex items-center justify-between text-[10px] text-slate-400">
            <div>
              <p className="font-semibold text-slate-600">LifeFlow Serology & Cross-Match Lab</p>
              <p>Authorized Blood Bank Dispatch Officer</p>
            </div>
            <div className="text-right">
              <span className="inline-block border-2 border-dashed border-slate-300 rounded px-3 py-1 font-bold text-slate-400 uppercase tracking-widest text-[9px]">
                OFFICIAL RECORD
              </span>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end space-x-3 shrink-0 no-print">
          <button onClick={onClose} className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-xl">
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-sm flex items-center space-x-2"
          >
            <Printer className="w-4 h-4" />
            <span>Print Requisition Slip</span>
          </button>
        </div>
      </div>
    </div>
  );
};
