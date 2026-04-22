import React from 'react';
import { Waves } from 'lucide-react';

const GateStatus = ({ gateOpen }) => {
  return (
    <div className="glass-panel rounded-[2rem] p-8 border border-slate-800/50 flex flex-col h-[320px]">
      <div className="flex items-center justify-between mb-8">
         <h3 className="text-sm font-bold text-white uppercase tracking-widest">Gate Status</h3>
         <div className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${gateOpen > 0 ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' : 'bg-slate-500/10 text-slate-500 border border-slate-500/20'}`}>
           {gateOpen > 0 ? 'Gate Open' : 'Gate Closed'}
         </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative">
        {/* Gate Visual */}
        <div className="w-48 h-40 border-4 border-slate-800 rounded-xl relative overflow-hidden bg-slate-900/50 shadow-2xl">
          {/* Water inside gate */}
          <div 
            className="absolute bottom-0 left-0 w-full bg-blue-600/40 transition-all duration-1000 ease-in-out"
            style={{ height: `${gateOpen}%` }}
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-blue-400/60 animate-pulse" />
          </div>
          
          {/* Gate mechanism */}
          <div 
             className="absolute top-0 left-0 w-full bg-slate-800/80 border-b border-slate-700 transition-all duration-1000 ease-in-out z-10"
             style={{ height: `${100 - gateOpen}%` }}
          >
            <div className="h-full w-full flex items-center justify-center">
               <div className="w-1 h-3/4 bg-slate-700 rounded-full mx-auto" />
            </div>
          </div>
          
          {/* Grid lines */}
          <div className="absolute inset-0 grid grid-cols-2 pointer-events-none opacity-20">
            <div className="border-r border-slate-600" />
            <div />
          </div>
        </div>

        <div className="mt-6 text-center">
           <div className="flex items-center justify-center gap-2 mb-1">
             <span className="text-4xl font-bold text-white">{gateOpen}%</span>
             <div className="flex flex-col items-start leading-none">
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Open</span>
             </div>
           </div>
           <p className="text-xs text-slate-400 font-medium tracking-wide">Height: {(gateOpen * 0.05).toFixed(2)} m / 5.00 m</p>
        </div>
      </div>

      <div className="mt-4">
         <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Estimated Outflow</span>
            <span className="text-xs text-white font-bold">1,250 m³/s</span>
         </div>
         <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 transition-all duration-1000" style={{ width: `${gateOpen}%` }} />
         </div>
      </div>
    </div>
  );
};

export default GateStatus;
