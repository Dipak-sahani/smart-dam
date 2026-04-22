import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const DamCapacityIndicator = ({ waterLevel }) => {
  // SVG Circle calculations
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (waterLevel / 100) * circumference;

  const systemHealth = [
    { label: 'Sensors Working', status: true },
    { label: 'WiFi Connected', status: true },
    { label: 'Strategic Plan Active', status: true },
    { label: 'Gate Mechanism OK', status: true },
  ];

  return (
    <div className="glass-panel rounded-[2rem] p-8 border border-slate-800/50 flex items-stretch h-[320px]">
      <div className="flex-1 flex flex-col items-center justify-center border-r border-slate-800 pr-4">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Dam Capacity</h3>
        
        <div className="relative flex items-center justify-center">
          <svg className="w-40 h-40 transform -rotate-90">
            {/* Background Circle */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              className="text-slate-800"
            />
            {/* Progress Circle */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="currentColor"
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              fill="transparent"
              className="text-emerald-500 transition-all duration-1000 ease-in-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center transform rotate-0">
            <span className="text-3xl font-bold text-white leading-none">{waterLevel}%</span>
          </div>
        </div>

        <div className="mt-8 text-center">
           <p className="text-sm font-bold text-white mb-1">{(waterLevel * 10).toFixed(2)} / 1000.00</p>
           <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">Million m³</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col pl-8 py-2">
         <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">System Health</h3>
         <ul className="space-y-6">
            {systemHealth.map((item, idx) => (
              <li key={idx} className="flex items-center gap-3">
                 <div className="p-1.5 bg-emerald-500/10 rounded-lg">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                 </div>
                 <span className="text-xs font-bold text-slate-200">{item.label}</span>
              </li>
            ))}
         </ul>
      </div>
    </div>
  );
};

export default DamCapacityIndicator;
