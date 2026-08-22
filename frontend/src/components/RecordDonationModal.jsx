import React, { useState, useEffect } from 'react';
import { X, Heart, Save, AlertCircle, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';

export const RecordDonationModal = ({ isOpen, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [donors, setDonors] = useState([]);

  const [formData, setFormData] = useState({
    donorId: '',
    donorName: '',
    bloodGroup: 'O+',
    units: 450,
    bloodPressure: '120/80',
    hemoglobin: 14.5,
    component: 'Whole Blood',
    campName: 'LifeFlow Central Blood Center',
    storageLocation: 'Fridge-A / Rack-1 / Shelf-1'
  });

  useEffect(() => {
    if (isOpen) {
      // Load donors list
      api.getUsers({ role: 'DONOR' })
        .then(data => setDonors(data))
        .catch(err => console.error('Failed to load donors:', err));
    }
  }, [isOpen]);

  const handleDonorSelect = (e) => {
    const selectedId = e.target.value;
    const donor = donors.find(d => d.id === selectedId);
    if (donor) {
      setFormData({
        ...formData,
        donorId: donor.id,
        donorName: donor.name,
        bloodGroup: donor.bloodGroup || 'O+'
      });
    } else {
      setFormData({
        ...formData,
        donorId: '',
        donorName: 'Walk-in Voluntary Donor',
        bloodGroup: 'O+'
      });
    }
  };

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await api.recordDonation(formData);
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to record donation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-5 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <h3 className="text-base font-bold">Record Completed Blood Donation</h3>
              <p className="text-xs text-emerald-100">Automatically adds tested blood unit to inventory</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="p-6 space-y-4 text-xs overflow-y-auto flex-1">
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Select Registered Donor (or Walk-in)</label>
              <select
                value={formData.donorId}
                onChange={handleDonorSelect}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="">-- Walk-in / Custom Donor --</option>
                {donors.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.bloodGroup}) - {d.email}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Donor Name *</label>
                <input
                  type="text"
                  required
                  value={formData.donorName}
                  onChange={(e) => setFormData({ ...formData, donorName: e.target.value })}
                  placeholder="Donor name..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Blood Group *</label>
                <select
                  value={formData.bloodGroup}
                  onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-bold text-rose-600 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                >
                  {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Blood Pressure (mmHg)</label>
                <input
                  type="text"
                  required
                  value={formData.bloodPressure}
                  onChange={(e) => setFormData({ ...formData, bloodPressure: e.target.value })}
                  placeholder="120/80"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Hemoglobin (g/dL)</label>
                <input
                  type="number"
                  step="0.1"
                  min="12.5"
                  max="20"
                  required
                  value={formData.hemoglobin}
                  onChange={(e) => setFormData({ ...formData, hemoglobin: e.target.value })}
                  placeholder="14.5"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Blood Component</label>
                <select
                  value={formData.component}
                  onChange={(e) => setFormData({ ...formData, component: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                >
                  <option value="Whole Blood">Whole Blood (450ml)</option>
                  <option value="Red Blood Cells">Red Blood Cells</option>
                  <option value="Platelets">Apheresis Platelets</option>
                  <option value="Plasma">Plasma</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Volume (ml)</label>
                <input
                  type="number"
                  value={formData.units}
                  onChange={(e) => setFormData({ ...formData, units: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Donation Site / Camp</label>
              <input
                type="text"
                value={formData.campName}
                onChange={(e) => setFormData({ ...formData, campName: e.target.value })}
                placeholder="LifeFlow Central Blood Center"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Initial Storage Placement</label>
              <input
                type="text"
                value={formData.storageLocation}
                onChange={(e) => setFormData({ ...formData, storageLocation: e.target.value })}
                placeholder="Fridge-A / Rack-1 / Shelf-1"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Pinned Sticky Bottom Actions Bar */}
          <div className="shrink-0 p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-xl transition-colors font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md shadow-emerald-600/30 flex items-center space-x-2 disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{loading ? 'Recording...' : 'Complete Donation & Add Unit'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
