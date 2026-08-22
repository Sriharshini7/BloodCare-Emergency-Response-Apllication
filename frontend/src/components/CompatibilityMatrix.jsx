import React, { useState } from 'react';
import { Check, X, Info, Sparkles, ArrowRight, ShieldCheck, Heart } from 'lucide-react';

const COMPATIBILITY_DATA = {
  'O-': {
    canGiveTo: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
    canReceiveFrom: ['O-'],
    tag: 'Universal RBC Donor',
    tagColor: 'bg-rose-100 text-rose-800 border-rose-300',
    description: 'O- Negative red blood cells can be transfused to patients of ANY blood group. Critical in emergency trauma centers.'
  },
  'O+': {
    canGiveTo: ['O+', 'A+', 'B+', 'AB+'],
    canReceiveFrom: ['O+', 'O-'],
    tag: 'Most In-Demand Blood Type',
    tagColor: 'bg-amber-100 text-amber-800 border-amber-300',
    description: 'O+ is the most common blood group globally. Given to any Rh-positive patient in urgent need.'
  },
  'A-': {
    canGiveTo: ['A-', 'A+', 'AB-', 'AB+'],
    canReceiveFrom: ['A-', 'O-'],
    tag: 'Rare & Essential',
    tagColor: 'bg-blue-100 text-blue-800 border-blue-300',
    description: 'A- patients can receive blood only from A- and O- donors. Essential for oncology and pediatric care.'
  },
  'A+': {
    canGiveTo: ['A+', 'AB+'],
    canReceiveFrom: ['A+', 'A-', 'O+', 'O-'],
    tag: 'High Platelet Yield',
    tagColor: 'bg-purple-100 text-purple-800 border-purple-300',
    description: 'A+ is among the most requested blood types for platelets and whole blood transfusions during major surgeries.'
  },
  'B-': {
    canGiveTo: ['B-', 'B+', 'AB-', 'AB+'],
    canReceiveFrom: ['B-', 'O-'],
    tag: 'Very Rare Type (<2%)',
    tagColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    description: 'Less than 2% of the world population has B- blood, making regular voluntary donations vital.'
  },
  'B+': {
    canGiveTo: ['B+', 'AB+'],
    canReceiveFrom: ['B+', 'B-', 'O+', 'O-'],
    tag: 'Frequent Need',
    tagColor: 'bg-teal-100 text-teal-800 border-teal-300',
    description: 'B+ donors can safely donate red cells to B+ and AB+ individuals, and plasma to many more.'
  },
  'AB-': {
    canGiveTo: ['AB-', 'AB+'],
    canReceiveFrom: ['AB-', 'A-', 'B-', 'O-'],
    tag: 'Rarest Blood Type (<1%)',
    tagColor: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300',
    description: 'AB- is the rarest blood group on earth. Only 1 in 100 people carry this unique genetic marker.'
  },
  'AB+': {
    canGiveTo: ['AB+'],
    canReceiveFrom: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
    tag: 'Universal RBC Recipient',
    tagColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    description: 'AB+ individuals can receive red blood cells from EVERY blood group without rejection.'
  }
};

const ALL_GROUPS = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];

export const CompatibilityMatrix = () => {
  const [selectedGroup, setSelectedGroup] = useState('O-');
  const activeInfo = COMPATIBILITY_DATA[selectedGroup];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 lg:p-8 shadow-xs">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold text-rose-600 uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Biological Compatibility Guide
          </span>
          <h3 className="text-2xl font-bold text-slate-900 mt-1 tracking-tight">
            Interactive Blood Compatibility Tool
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Select a blood group to see who can donate and who can safely receive transfusions.
          </p>
        </div>

        {/* Group Selector Pills */}
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-2xl border border-slate-200">
          {ALL_GROUPS.map((bg) => (
            <button
              key={bg}
              onClick={() => setSelectedGroup(bg)}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
                selectedGroup === bg
                  ? 'bg-rose-600 text-white shadow-sm scale-105'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-white/80'
              }`}
            >
              {bg}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Group Dynamic Card */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 lg:p-8 shadow-lg mb-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 w-64 h-64 rounded-full bg-rose-600/20 blur-3xl pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center space-x-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-rose-600 to-rose-500 text-white flex items-center justify-center font-extrabold text-2xl shadow-lg shadow-rose-600/40">
              {selectedGroup}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="text-xl font-bold">Blood Group {selectedGroup}</h4>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${activeInfo.tagColor}`}>
                  {activeInfo.tag}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
                {activeInfo.description}
              </p>
            </div>
          </div>
        </div>

        {/* Compatibility Flow Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-6 border-t border-slate-700/60">
          
          {/* Can Give Blood To */}
          <div className="bg-slate-800/80 rounded-xl p-5 border border-slate-700">
            <div className="flex items-center space-x-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Can DONATE Red Cells To:
              </h5>
            </div>
            <div className="flex flex-wrap gap-2">
              {ALL_GROUPS.map((bg) => {
                const can = activeInfo.canGiveTo.includes(bg);
                return (
                  <span
                    key={bg}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 border ${
                      can
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-xs'
                        : 'bg-slate-800 text-slate-500 border-slate-700 opacity-40 line-through'
                    }`}
                  >
                    {can && <Check className="w-3.5 h-3.5 mr-1 text-emerald-400" />}
                    <span>{bg}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Can Receive Blood From */}
          <div className="bg-slate-800/80 rounded-xl p-5 border border-slate-700">
            <div className="flex items-center space-x-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-400"></span>
              <h5 className="text-xs font-bold uppercase tracking-wider text-blue-400">
                Can RECEIVE Red Cells From:
              </h5>
            </div>
            <div className="flex flex-wrap gap-2">
              {ALL_GROUPS.map((bg) => {
                const can = activeInfo.canReceiveFrom.includes(bg);
                return (
                  <span
                    key={bg}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 border ${
                      can
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 shadow-xs'
                        : 'bg-slate-800 text-slate-500 border-slate-700 opacity-40 line-through'
                    }`}
                  >
                    {can && <Check className="w-3.5 h-3.5 mr-1 text-blue-400" />}
                    <span>{bg}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Reference Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
          <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
            <tr>
              <th className="py-3 px-4">Blood Group</th>
              <th className="py-3 px-4">Antigens Present</th>
              <th className="py-3 px-4">Antibodies in Plasma</th>
              <th className="py-3 px-4">Compatible Donors (Give)</th>
              <th className="py-3 px-4">Compatible Recipients (Receive)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            <tr className={selectedGroup === 'O-' ? 'bg-rose-50/70 font-semibold' : ''}>
              <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-slate-100 font-bold">O-</span></td>
              <td className="py-3 px-4 text-slate-500">None</td>
              <td className="py-3 px-4 text-slate-500">Anti-A, Anti-B</td>
              <td className="py-3 px-4 text-emerald-600 font-bold">All Blood Types (Universal)</td>
              <td className="py-3 px-4 text-rose-600">O- only</td>
            </tr>
            <tr className={selectedGroup === 'O+' ? 'bg-rose-50/70 font-semibold' : ''}>
              <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-slate-100 font-bold">O+</span></td>
              <td className="py-3 px-4">Rh factor</td>
              <td className="py-3 px-4">Anti-A, Anti-B</td>
              <td className="py-3 px-4">O+, A+, B+, AB+</td>
              <td className="py-3 px-4">O+, O-</td>
            </tr>
            <tr className={selectedGroup === 'A-' ? 'bg-rose-50/70 font-semibold' : ''}>
              <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-slate-100 font-bold">A-</span></td>
              <td className="py-3 px-4">A antigen</td>
              <td className="py-3 px-4">Anti-B</td>
              <td className="py-3 px-4">A-, A+, AB-, AB+</td>
              <td className="py-3 px-4">A-, O-</td>
            </tr>
            <tr className={selectedGroup === 'A+' ? 'bg-rose-50/70 font-semibold' : ''}>
              <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-slate-100 font-bold">A+</span></td>
              <td className="py-3 px-4">A antigen, Rh factor</td>
              <td className="py-3 px-4">Anti-B</td>
              <td className="py-3 px-4">A+, AB+</td>
              <td className="py-3 px-4">A+, A-, O+, O-</td>
            </tr>
            <tr className={selectedGroup === 'B-' ? 'bg-rose-50/70 font-semibold' : ''}>
              <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-slate-100 font-bold">B-</span></td>
              <td className="py-3 px-4">B antigen</td>
              <td className="py-3 px-4">Anti-A</td>
              <td className="py-3 px-4">B-, B+, AB-, AB+</td>
              <td className="py-3 px-4">B-, O-</td>
            </tr>
            <tr className={selectedGroup === 'B+' ? 'bg-rose-50/70 font-semibold' : ''}>
              <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-slate-100 font-bold">B+</span></td>
              <td className="py-3 px-4">B antigen, Rh factor</td>
              <td className="py-3 px-4">Anti-A</td>
              <td className="py-3 px-4">B+, AB+</td>
              <td className="py-3 px-4">B+, B-, O+, O-</td>
            </tr>
            <tr className={selectedGroup === 'AB-' ? 'bg-rose-50/70 font-semibold' : ''}>
              <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-slate-100 font-bold">AB-</span></td>
              <td className="py-3 px-4">A & B antigens</td>
              <td className="py-3 px-4">None</td>
              <td className="py-3 px-4">AB-, AB+</td>
              <td className="py-3 px-4">AB-, A-, B-, O-</td>
            </tr>
            <tr className={selectedGroup === 'AB+' ? 'bg-rose-50/70 font-semibold' : ''}>
              <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-slate-100 font-bold">AB+</span></td>
              <td className="py-3 px-4">A, B antigens & Rh</td>
              <td className="py-3 px-4">None</td>
              <td className="py-3 px-4">AB+ only</td>
              <td className="py-3 px-4 text-emerald-600 font-bold">All Blood Types (Universal)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
