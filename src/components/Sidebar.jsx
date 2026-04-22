import React from 'react';
import {
  BarChart3,
  Waves,
  Droplets,
  Activity,
  Bell,
  Settings,
  LayoutDashboard,
  CloudRain,
  MapPin,
  Info,
  Sparkles
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'live', icon: Activity, label: 'Live Data' },
  { id: 'history', icon: BarChart3, label: 'History & Graphs' },
  { id: 'gate', icon: Waves, label: 'Gate Control' },
  { id: 'ai', icon: Sparkles, label: 'AI Insights' },
  { id: 'plan', icon: CloudRain, label: 'Strategic Plan' },
  { id: 'alerts', icon: Bell, label: 'Alerts' },
];

const Sidebar = ({ activeItem, setActiveItem, currentPlan, onPlanChange, selectedDam }) => {
  const locationName = selectedDam?.name || '';
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass-panel border-r border-slate-800 flex flex-col z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
          <Waves className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-white font-bold text-lg tracking-tight leading-none">SMART DAM</h1>
          <p className="text-slate-400 text-xs mt-1 lowercase tracking-widest">Logic-Driven Monitoring</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveItem(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                  activeItem === item.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                )}
              >
                <item.icon className={cn("w-5 h-5", activeItem === item.id ? "text-white" : "group-hover:text-blue-400")} />
                <span className="font-medium text-sm">
                  {item.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-6 py-4 border-t border-slate-800">
        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-3">Monsoon Planning Mode</label>
        <div className="flex bg-slate-900/80 rounded-xl p-1 border border-slate-800">
          <button
            onClick={() => onPlanChange('stable')}
            className={cn(
              "flex-1 py-2 text-[10px] font-bold rounded-lg transition-all",
              currentPlan === 'stable' ? "bg-blue-600 text-white shadow-md" : "text-slate-400 hover:text-slate-200"
            )}
          >
            STABLE
          </button>
          <button
            onClick={() => onPlanChange('unstable')}
            className={cn(
              "flex-1 py-2 text-[10px] font-bold rounded-lg transition-all",
              currentPlan === 'unstable' ? "bg-orange-600 text-white shadow-md" : "text-slate-400 hover:text-slate-200"
            )}
          >
            UNSTABLE
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-slate-900/50 rounded-2xl p-4 border border-slate-800">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider text-nowrap">Dam Location</span>
          </div>
          <p className="text-sm text-slate-100 font-medium mb-1">{locationName || selectedDam?.name || 'Narmada River'}</p>
          <p className="text-[10px] text-slate-500 tracking-wider uppercase">{locationName ? 'Detected Region' : (selectedDam?.location || 'India')}</p>

          <hr className="border-slate-800 my-4" />

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Capacity</span>
                <span className="text-[10px] text-blue-400 font-bold">100M m³</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 w-[68%]" />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Coords</span>
              <p className="text-[10px] text-white font-medium">{selectedDam?.coords.lat.toFixed(4)}, {selectedDam?.coords.lon.toFixed(4)}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>

  );

};

export default Sidebar;
