import React, { useState, useEffect } from 'react';
import { X, Box, Save, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

export const InventoryModal = ({ isOpen, onClose, item, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    bagId: '',
    bloodGroup: 'O+',
    component: 'Whole Blood',
    units: 450,
    donorName: 'Voluntary Donor',
    collectedDate: new Date().toISOString().split('T')[0],
    expiryDate: '',
    storageLocation: 'Fridge-A / Rack-1 / Shelf-1',
    status: 'Available',
    notes: ''
  });

  useEffect(() => {
    if (item) {
      setFormData({
        bagId: item.bagId || '',
        bloodGroup: item.bloodGroup || 'O+',
        component: item.component || 'Whole Blood',
        units: item.units || 450,
        donorName: item.donorName || '',
        collectedDate: item.collectedDate ? item.collectedDate.split('T')[0] : '',
        expiryDate: item.expiryDate ? item.expiryDate.split('T')[0] : '',
        storageLocation: item.storageLocation || '',
        status: item.status || 'Available',
        notes: item.notes || ''
      });
    } else {
      // New unit defaults
      const now = new Date();
      const exp = new Date(now.getTime() + 35 * 24 * 60 * 60 * 1000);
      setFormData({
        bagId: `BAG-${Math.floor(1000 + Math.random() * 9000)}`,
        bloodGroup: 'O+',
        component: 'Whole Blood',
        units: 450,
        donorName: 'Voluntary Donor',
        collectedDate: now.toISOString().split('T')[0],
        expiryDate: exp.toISOString().split('T')[0],
        storageLocation: 'Fridge-A / Rack-1 / Shelf-1',
        status: 'Available',
        notes: 'Screened & Serology Clear'
      });
    }
  }, [item, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (item?.id) {
        await api.updateInventory(item.id, formData);
      } else {
        await api.createInventory(formData);
      }
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save inventory item.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-5 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Box className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold">
                {item ? `Edit Blood Unit (${item.bagId})` : 'Add New Blood Unit to Inventory'}
              </h3>
              <p className="text-xs text-blue-100">Lab verification & storage location update</p>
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

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Bag Barcode ID *</label>
                <input
                  type="text"
                  required
                  value={formData.bagId}
                  onChange={(e) => setFormData({ ...formData, bagId: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Blood Group *</label>
                <select
                  value={formData.bloodGroup}
                  onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-bold text-rose-600 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Blood Component</label>
                <select
                  value={formData.component}
                  onChange={(e) => setFormData({ ...formData, component: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="Whole Blood">Whole Blood (WB)</option>
                  <option value="Red Blood Cells">Red Blood Cells (PRBC)</option>
                  <option value="Platelets">Platelets (SDP/RDP)</option>
                  <option value="Plasma">Fresh Frozen Plasma (FFP)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Volume (ml)</label>
                <input
                  type="number"
                  value={formData.units}
                  onChange={(e) => setFormData({ ...formData, units: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Donor Name / Code</label>
                <input
                  type="text"
                  value={formData.donorName}
                  onChange={(e) => setFormData({ ...formData, donorName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Inventory Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="Available">Available for Dispatch</option>
                  <option value="Reserved">Reserved (Matched)</option>
                  <option value="Expired">Expired</option>
                  <option value="Transfused">Transfused / Dispatched</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Collection Date</label>
                <input
                  type="date"
                  required
                  value={formData.collectedDate}
                  onChange={(e) => setFormData({ ...formData, collectedDate: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Expiry Date</label>
                <input
                  type="date"
                  required
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-semibold text-rose-700"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Storage Location (Fridge / Shelf)</label>
              <input
                type="text"
                required
                value={formData.storageLocation}
                onChange={(e) => setFormData({ ...formData, storageLocation: e.target.value })}
                placeholder="e.g. Fridge-B / Rack-2 / Shelf-1"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Lab Testing Notes</label>
              <textarea
                rows={2}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="CMV negative, antibody screen negative..."
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              ></textarea>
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
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-600/30 flex items-center space-x-2 disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{loading ? 'Saving...' : item ? 'Update Unit' : 'Add to Stock'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
