import React, { useState, useEffect } from 'react';
import { Bell, User, Search, Calendar, Clock } from 'lucide-react';

const Header = ({ dams, selectedDam, onDamChange, onAddDam, onDeleteDam }) => {
  const [time, setTime] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDam, setNewDam] = useState({ name: '', lat: '', lon: '' });

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSaveDam = (e) => {
    e.preventDefault();
    if (!newDam.name || !newDam.lat || !newDam.lon) return;
    
    onAddDam({
      name: newDam.name,
      coords: { 
        lat: parseFloat(newDam.lat), 
        lon: parseFloat(newDam.lon) 
      }
    });
    setNewDam({ name: '', lat: '', lon: '' });
    setShowAddModal(false);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <header className="flex items-center justify-between py-6 px-10 relative">
      <div className="flex items-center gap-10">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-2xl font-bold text-white tracking-tight text-nowrap">DASHBOARD</h2>
            <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">Live</span>
            </div>
          </div>
          <p className="text-slate-400 text-sm">Monitoring & Analytics</p>
        </div>

        <div className="flex flex-col gap-1.5 min-w-[200px]">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Active Dam Location</label>
            <button 
              onClick={() => setShowAddModal(true)}
              className="text-[10px] font-bold text-blue-500 hover:text-blue-400 uppercase tracking-widest flex items-center gap-1 transition-colors"
            >
              <Search className="w-3 h-3 rotate-45" /> Add New
            </button>
          </div>
          <div className="relative group">
            <select 
              value={selectedDam.id}
              onChange={(e) => onDamChange(dams.find(d => d.id === e.target.value))}
              className="w-full bg-slate-900 border border-slate-800 text-white text-sm font-medium rounded-xl py-2.5 px-4 appearance-none cursor-pointer focus:outline-none focus:border-blue-500/50 transition-all hover:bg-slate-800 pr-10"
            >
              {dams.map(dam => (
                <option key={dam.id} value={dam.id}>{dam.name}</option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
              <Search className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Add Dam Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="glass-panel w-full max-w-md p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
            >
              <Search className="w-5 h-5 rotate-45" />
            </button>
            
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-blue-600/10 rounded-2xl border border-blue-600/20">
                <Search className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Add New Dam</h3>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Configure monitoring coordinates</p>
              </div>
            </div>

            <form onSubmit={handleSaveDam} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Dam Name</label>
                <input 
                  type="text"
                  placeholder="e.g. Bhakra Dam"
                  value={newDam.name}
                  onChange={e => setNewDam(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-slate-900 border border-slate-800 text-white text-sm rounded-xl p-3 focus:outline-none focus:border-blue-500/50 transition-all"
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Latitude</label>
                  <input 
                    type="number"
                    step="0.0001"
                    placeholder="21.8380"
                    value={newDam.lat}
                    onChange={e => setNewDam(prev => ({ ...prev, lat: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 text-white text-sm rounded-xl p-3 focus:outline-none focus:border-blue-500/50 transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Longitude</label>
                  <input 
                    type="number"
                    step="0.0001"
                    placeholder="73.7483"
                    value={newDam.lon}
                    onChange={e => setNewDam(prev => ({ ...prev, lon: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 text-white text-sm rounded-xl p-3 focus:outline-none focus:border-blue-500/50 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-4">
                <button 
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs font-bold uppercase tracking-widest rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-blue-900/20"
                >
                  Save Location
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-6 text-slate-300">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-500" />
            <span className="text-sm font-medium">{formatDate(time)}</span>
          </div>
          <div className="flex items-center gap-2 border-l border-slate-800 pl-6">
            <Clock className="w-4 h-4 text-slate-500" />
            <span className="text-sm font-medium uppercase">{formatTime(time)}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 border-l border-slate-800 pl-8">
          <button className="relative p-2.5 bg-slate-900/50 hover:bg-slate-800 rounded-xl transition-colors border border-slate-800 group">
            <Bell className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
            <span className="absolute top-2 right-2 w-4 h-4 bg-red-600 rounded-full border-2 border-slate-950 flex items-center justify-center text-[10px] font-bold text-white">3</span>
          </button>
          
          <button className="flex items-center gap-3 p-1.5 pr-4 bg-slate-900/50 hover:bg-slate-800 rounded-xl transition-colors border border-slate-800">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium text-white">Admin</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
