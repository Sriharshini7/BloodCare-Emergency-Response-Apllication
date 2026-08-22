import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import {
  Box,
  Droplets,
  Clock,
  AlertTriangle,
  PlusCircle,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Truck,
  FileText,
  Search,
  Filter,
  RefreshCw,
  Heart,
  Calendar,
  Layers
} from 'lucide-react';
import { InventoryModal } from '../components/InventoryModal';
import { RecordDonationModal } from '../components/RecordDonationModal';
import { RequisitionSlipModal } from '../components/RequisitionSlipModal';

export const StaffDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' | 'requests'
  
  // Inventory State
  const [inventory, setInventory] = useState([]);
  const [invLoading, setInvLoading] = useState(true);
  const [invFilterGroup, setInvFilterGroup] = useState('');
  const [invFilterComponent, setInvFilterComponent] = useState('');
  const [invFilterStatus, setInvFilterStatus] = useState('');
  const [invSearch, setInvSearch] = useState('');
  const [expiringOnly, setExpiringOnly] = useState(false);
  
  // Requests State
  const [requests, setRequests] = useState([]);
  const [reqLoading, setReqLoading] = useState(true);
  const [reqFilterStatus, setReqFilterStatus] = useState('');
  const [reqFilterUrgency, setReqFilterUrgency] = useState('');
  const [reqSearch, setReqSearch] = useState('');

  // Modals
  const [inventoryModalOpen, setInventoryModalOpen] = useState(false);
  const [selectedInvItem, setSelectedInvItem] = useState(null);
  const [donationModalOpen, setDonationModalOpen] = useState(false);
  const [slipModalOpen, setSlipModalOpen] = useState(false);
  const [selectedReqForSlip, setSelectedReqForSlip] = useState(null);
  
  // Allocation action state
  const [allocatingReqId, setAllocatingReqId] = useState(null);
  const [selectedBagsForAllocation, setSelectedBagsForAllocation] = useState([]);
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  const [rejectingReqId, setRejectingReqId] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const fetchInventory = async () => {
    setInvLoading(true);
    try {
      const params = {};
      if (invFilterGroup) params.bloodGroup = invFilterGroup;
      if (invFilterComponent) params.component = invFilterComponent;
      if (invFilterStatus) params.status = invFilterStatus;
      if (invSearch) params.search = invSearch;
      if (expiringOnly) params.expiringSoon = 'true';

      const data = await api.getInventory(params);
      setInventory(data);
    } catch (err) {
      console.error('Failed to load inventory:', err);
    } finally {
      setInvLoading(false);
    }
  };

  const fetchRequests = async () => {
    setReqLoading(true);
    try {
      const params = {};
      if (reqFilterStatus) params.status = reqFilterStatus;
      if (reqFilterUrgency) params.urgency = reqFilterUrgency;
      if (reqSearch) params.search = reqSearch;

      const data = await api.getAllRequests(params);
      setRequests(data);
    } catch (err) {
      console.error('Failed to load requests:', err);
    } finally {
      setReqLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, [invFilterGroup, invFilterComponent, invFilterStatus, invSearch, expiringOnly]);

  useEffect(() => {
    fetchRequests();
  }, [reqFilterStatus, reqFilterUrgency, reqSearch]);

  const handleDeleteUnit = async (id, bagId) => {
    if (!window.confirm(`Are you sure you want to discard/delete blood unit ${bagId}?`)) return;
    try {
      await api.deleteInventory(id);
      fetchInventory();
    } catch (err) {
      alert(err.message || 'Failed to delete blood unit.');
    }
  };

  const handleOpenEditUnit = (item) => {
    setSelectedInvItem(item);
    setInventoryModalOpen(true);
  };

  const handleOpenAddUnit = () => {
    setSelectedInvItem(null);
    setInventoryModalOpen(true);
  };

  // Status updates on requests
  const handleApproveAndAllocate = async (req) => {
    // Find compatible available bags in inventory
    const matchingBags = inventory.filter(
      i => i.bloodGroup === req.bloodGroup && i.status === 'Available'
    );

    if (matchingBags.length < req.unitsNeeded) {
      alert(`Warning: Only ${matchingBags.length} available bag(s) of ${req.bloodGroup} in stock, but ${req.unitsNeeded} requested. Allocating available stock.`);
    }

    const bagsToAllocate = matchingBags.slice(0, req.unitsNeeded).map(b => b.bagId);
    
    try {
      await api.updateRequestStatus(req.id, {
        status: 'APPROVED',
        allocatedBags: bagsToAllocate,
        notes: `Approved by ${user?.name}. Allocated ${bagsToAllocate.length} unit(s).`
      });
      fetchRequests();
      fetchInventory();
    } catch (err) {
      alert(err.message || 'Failed to approve request.');
    }
  };

  const handleDispatch = async (reqId) => {
    try {
      await api.updateRequestStatus(reqId, {
        status: 'DISPATCHED',
        notes: `Handed over to medical courier at ${new Date().toLocaleTimeString()}`
      });
      fetchRequests();
    } catch (err) {
      alert(err.message || 'Failed to dispatch request.');
    }
  };

  const handleFulfill = async (req) => {
    try {
      await api.updateRequestStatus(req.id, {
        status: 'FULFILLED',
        allocatedBags: req.allocatedBags,
        notes: 'Transfusion verified completed by hospital station.'
      });
      fetchRequests();
      fetchInventory();
    } catch (err) {
      alert(err.message || 'Failed to mark as fulfilled.');
    }
  };

  const handleOpenReject = (reqId) => {
    setRejectingReqId(reqId);
    setRejectionReason('Insufficient inventory / Cross-match incompatible');
    setRejectionModalOpen(true);
  };

  const handleConfirmReject = async () => {
    if (!rejectingReqId) return;
    try {
      await api.updateRequestStatus(rejectingReqId, {
        status: 'REJECTED',
        rejectionReason
      });
      setRejectionModalOpen(false);
      setRejectingReqId(null);
      fetchRequests();
    } catch (err) {
      alert(err.message || 'Failed to reject request.');
    }
  };

  const expiringCount = inventory.filter(i => {
    if (!i.expiryDate || i.status !== 'Available') return false;
    const exp = new Date(i.expiryDate);
    const now = new Date();
    const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    return exp <= in7Days;
  }).length;

  const pendingRequestsCount = requests.filter(r => r.status === 'PENDING').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
            <Box className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold text-slate-900">Blood Bank Inventory & Staff Station</h1>
              <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full border border-blue-200">
                Staff Operations
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Logged in as {user?.name || 'Staff Member'} • Station Inventory Management
            </p>
          </div>
        </div>

        {/* Top Actions */}
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setDonationModalOpen(true)}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center space-x-1.5"
          >
            <Heart className="w-3.5 h-3.5 fill-white" />
            <span>Record Walk-in Donation</span>
          </button>

          <button
            onClick={handleOpenAddUnit}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center space-x-1.5"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Add Blood Bag</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs (Inventory vs Requisitions) */}
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
            activeTab === 'inventory'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Blood Inventory Stock ({inventory.length})</span>
          {expiringCount > 0 && (
            <span className="ml-1 px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[10px]">
              {expiringCount} expiring
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('requests')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
            activeTab === 'requests'
              ? 'bg-rose-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Patient Requisitions Queue ({requests.length})</span>
          {pendingRequestsCount > 0 && (
            <span className="ml-1 px-1.5 py-0.2 rounded-full bg-amber-500 text-white text-[10px] animate-pulse">
              {pendingRequestsCount} new
            </span>
          )}
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: INVENTORY MANAGEMENT */}
      {/* ========================================================================= */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          
          {/* Filters Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
            
            {/* Search input */}
            <div className="relative flex-1 max-w-xs">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={invSearch}
                onChange={(e) => setInvSearch(e.target.value)}
                placeholder="Search bag ID, donor, shelf..."
                className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Blood Group Filter */}
              <select
                value={invFilterGroup}
                onChange={(e) => setInvFilterGroup(e.target.value)}
                className="px-2.5 py-1.5 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none"
              >
                <option value="">All Groups</option>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>

              {/* Component Filter */}
              <select
                value={invFilterComponent}
                onChange={(e) => setInvFilterComponent(e.target.value)}
                className="px-2.5 py-1.5 border border-slate-200 rounded-xl font-medium text-slate-700 focus:outline-none"
              >
                <option value="">All Components</option>
                <option value="Whole Blood">Whole Blood</option>
                <option value="Red Blood Cells">Red Blood Cells</option>
                <option value="Platelets">Platelets</option>
                <option value="Plasma">Plasma</option>
              </select>

              {/* Status Filter */}
              <select
                value={invFilterStatus}
                onChange={(e) => setInvFilterStatus(e.target.value)}
                className="px-2.5 py-1.5 border border-slate-200 rounded-xl font-medium text-slate-700 focus:outline-none"
              >
                <option value="">All Statuses</option>
                <option value="Available">Available</option>
                <option value="Reserved">Reserved</option>
                <option value="Expired">Expired</option>
                <option value="Transfused">Transfused</option>
              </select>

              {/* Expiring Soon Toggle Button */}
              <button
                onClick={() => setExpiringOnly(!expiringOnly)}
                className={`px-3 py-1.5 rounded-xl font-bold flex items-center space-x-1.5 border transition-all ${
                  expiringOnly
                    ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                    : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Expiring ≤ 7d ({expiringCount})</span>
              </button>

              <button
                onClick={fetchInventory}
                className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg border border-slate-200"
                title="Refresh"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Inventory Table */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3.5 px-4">Bag ID</th>
                    <th className="py-3.5 px-4">Group</th>
                    <th className="py-3.5 px-4">Component</th>
                    <th className="py-3.5 px-4">Volume</th>
                    <th className="py-3.5 px-4">Storage Location</th>
                    <th className="py-3.5 px-4">Expiry Date</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {inventory.map((item) => {
                    const isExpSoon = item.expiryDate && (new Date(item.expiryDate) - new Date()) / (1000 * 60 * 60 * 24) <= 7 && item.status === 'Available';
                    
                    return (
                      <tr
                        key={item.id}
                        className={`hover:bg-slate-50 transition-colors ${
                          isExpSoon ? 'bg-rose-50/40' : ''
                        }`}
                      >
                        <td className="py-3 px-4 font-mono font-bold text-slate-900">
                          {item.bagId}
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 font-extrabold text-xs">
                            {item.bloodGroup}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-700 font-semibold">{item.component}</td>
                        <td className="py-3 px-4 text-slate-500">{item.units} ml</td>
                        <td className="py-3 px-4 font-mono text-[11px] text-slate-600">
                          {item.storageLocation || 'Main Unit'}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-1">
                            <span className={isExpSoon ? 'text-rose-600 font-bold' : 'text-slate-600'}>
                              {item.expiryDate?.split('T')[0]}
                            </span>
                            {isExpSoon && (
                              <span className="px-1.5 py-0.2 rounded bg-rose-100 text-rose-800 text-[9px] font-bold">
                                Exp Soon!
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            item.status === 'Available'
                              ? 'bg-emerald-100 text-emerald-800'
                              : item.status === 'Reserved'
                              ? 'bg-purple-100 text-purple-800'
                              : item.status === 'Expired'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => handleOpenEditUnit(item)}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Edit Unit Details"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteUnit(item.id, item.bagId)}
                              className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                              title="Discard/Delete Unit"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {inventory.length === 0 && (
              <div className="p-8 text-center text-slate-400 text-xs">
                No inventory units match your search/filter criteria.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: PATIENT REQUISITIONS QUEUE */}
      {/* ========================================================================= */}
      {activeTab === 'requests' && (
        <div className="space-y-6">
          
          {/* Requests Filters */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
            <div className="relative flex-1 max-w-xs">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={reqSearch}
                onChange={(e) => setReqSearch(e.target.value)}
                placeholder="Search patient, hospital, group..."
                className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={reqFilterStatus}
                onChange={(e) => setReqFilterStatus(e.target.value)}
                className="px-2.5 py-1.5 border border-slate-200 rounded-xl font-medium text-slate-700 focus:outline-none"
              >
                <option value="">All Statuses</option>
                <option value="PENDING">Pending Approval</option>
                <option value="APPROVED">Approved</option>
                <option value="DISPATCHED">Dispatched</option>
                <option value="FULFILLED">Fulfilled</option>
                <option value="REJECTED">Rejected</option>
              </select>

              <select
                value={reqFilterUrgency}
                onChange={(e) => setReqFilterUrgency(e.target.value)}
                className="px-2.5 py-1.5 border border-slate-200 rounded-xl font-medium text-slate-700 focus:outline-none"
              >
                <option value="">All Urgencies</option>
                <option value="CRITICAL">🚨 Critical</option>
                <option value="URGENT">⚠️ Urgent</option>
                <option value="NORMAL">📅 Scheduled</option>
              </select>

              <button
                onClick={fetchRequests}
                className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg border border-slate-200"
                title="Refresh"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Requests Queue Cards / Table */}
          <div className="space-y-4">
            {requests.map((req) => (
              <div
                key={req.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-all text-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-bold text-slate-800">{req.id}</span>
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                      req.urgency === 'CRITICAL' ? 'bg-rose-600 text-white animate-pulse' : req.urgency === 'URGENT' ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {req.urgency}
                    </span>
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                      req.status === 'PENDING' ? 'bg-amber-100 text-amber-800' : req.status === 'APPROVED' ? 'bg-purple-100 text-purple-800' : req.status === 'DISPATCHED' ? 'bg-blue-100 text-blue-800' : req.status === 'FULFILLED' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {req.status}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">
                    {req.patientName} • Needs <span className="text-rose-600 font-extrabold">{req.unitsNeeded} unit(s) of {req.bloodGroup}</span> ({req.component})
                  </h3>

                  <p className="text-slate-500 text-[11px]">
                    Hospital: <strong className="text-slate-700">{req.hospitalName}</strong> • Attending: {req.doctorName || 'Dr. Vance'} ({req.doctorContact || 'N/A'})
                  </p>

                  {req.allocatedBags && req.allocatedBags.length > 0 && (
                    <p className="text-emerald-700 font-medium text-[11px] flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Allocated Bag(s): {req.allocatedBags.join(', ')}</span>
                    </p>
                  )}

                  {req.rejectionReason && (
                    <p className="text-rose-600 font-medium text-[11px]">
                      Reason: {req.rejectionReason}
                    </p>
                  )}
                </div>

                {/* Staff Actions for Requisition */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    onClick={() => {
                      setSelectedReqForSlip(req);
                      setSlipModalOpen(true);
                    }}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl flex items-center space-x-1"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View Manifest</span>
                  </button>

                  {req.status === 'PENDING' && (
                    <>
                      <button
                        onClick={() => handleApproveAndAllocate(req)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs flex items-center space-x-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approve & Allocate</span>
                      </button>
                      <button
                        onClick={() => handleOpenReject(req.id)}
                        className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold rounded-xl flex items-center space-x-1"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Decline</span>
                      </button>
                    </>
                  )}

                  {req.status === 'APPROVED' && (
                    <button
                      onClick={() => handleDispatch(req.id)}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs flex items-center space-x-1"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Dispatch to Hospital</span>
                    </button>
                  )}

                  {req.status === 'DISPATCHED' && (
                    <button
                      onClick={() => handleFulfill(req)}
                      className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-xs flex items-center space-x-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mark Transfused (Fulfilled)</span>
                    </button>
                  )}
                </div>
              </div>
            ))}

            {requests.length === 0 && (
              <div className="bg-white rounded-2xl p-8 border text-center text-slate-400 text-xs">
                No patient blood requisitions found.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modals */}
      <InventoryModal
        isOpen={inventoryModalOpen}
        onClose={() => setInventoryModalOpen(false)}
        item={selectedInvItem}
        onSuccess={() => fetchInventory()}
      />

      <RecordDonationModal
        isOpen={donationModalOpen}
        onClose={() => setDonationModalOpen(false)}
        onSuccess={() => {
          fetchInventory();
        }}
      />

      <RequisitionSlipModal
        isOpen={slipModalOpen}
        onClose={() => setSlipModalOpen(false)}
        request={selectedReqForSlip}
      />

      {/* Rejection reason modal */}
      {rejectionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-xl border text-xs">
            <h3 className="text-sm font-bold text-slate-900">Decline Blood Requisition</h3>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Reason for Rejection</label>
              <textarea
                rows={3}
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
              ></textarea>
            </div>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setRejectionModalOpen(false)}
                className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReject}
                className="px-4 py-1.5 bg-rose-600 text-white font-bold rounded-lg hover:bg-rose-700"
              >
                Confirm Decline
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
