import React from 'react';
import { Waves, Settings, AlertTriangle, ArrowRight, Play, Square } from 'lucide-react';
import GateStatus from '../components/widgets/GateStatus';

const GateControl = ({ damData }) => {
  const gateHistory = [
    { time: '10:00', pos: 0, status: 'Closed' },
    { time: '10:15', pos: 25, status: 'Opening' },
    { time: '10:30', pos: 25, status: 'Opened' },
    { time: '10:45', pos: 25, status: 'Opened' },
    { time: '11:00', pos: 10, status: 'Closing' },
  ];

  return (
    <div className="px-10 pb-10 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Gate Management</h2>
          <p className="text-slate-400">Precision flow control and mechanical status</p>
        </div>
        <div className="flex gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                <AlertTriangle className="w-4 h-4 text-orange-500" />
                <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Manual Override Active</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
              <GateStatus gateOpen={damData.gate} />
          </div>
          
          <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="glass-panel p-8 rounded-[2rem] border border-slate-800/50 flex-1">
                  <div className="flex items-center justify-between mb-8">
                      <h3 className="text-sm font-bold text-white uppercase tracking-widest">Command Center</h3>
                      <Settings className="w-5 h-5 text-slate-500" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                          <div>
                              <div className="flex justify-between mb-3">
                                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Target Position</span>
                                  <span className="text-xs font-bold text-blue-400">45%</span>
                              </div>
                              <input type="range" className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                          </div>
                          
                          <div className="flex gap-4">
                              <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-colors">
                                  <Play className="w-4 h-4 fill-current" />
                                  Apply
                              </button>
                              <button className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition-colors">
                                  <Square className="w-4 h-4 fill-current" />
                                  Stop
                              </button>
                          </div>
                      </div>
                      
                      <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800">
                          <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Outflow Metrics</h4>
                          <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                  <span className="text-xs text-slate-400">Current Flow</span>
                                  <span className="text-sm font-bold text-white">1,240 m³/s</span>
                              </div>
                              <div className="flex justify-between items-center">
                                  <span className="text-xs text-slate-400">Velocity</span>
                                  <span className="text-sm font-bold text-white">4.2 m/s</span>
                              </div>
                              <div className="flex justify-between items-center border-t border-slate-800 pt-4 mt-2">
                                  <span className="text-xs text-slate-400">Gate Pressure</span>
                                  <span className="text-sm font-bold text-emerald-500">Normal</span>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>

              <div className="glass-panel p-8 rounded-[2rem] border border-slate-800/50">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Recent Gate Operations</h3>
                  <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
                      {gateHistory.map((log, idx) => (
                          <div key={idx} className="flex-shrink-0 w-40 bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
                              <div className="flex justify-between items-start mb-3">
                                  <span className="text-[10px] font-bold text-slate-500">{log.time}</span>
                                  <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded uppercase ${log.status === 'Opened' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-blue-500/10 text-blue-500'}`}>{log.status}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                  <div className="h-12 w-1.5 bg-slate-800 rounded-full relative overflow-hidden">
                                      <div className="absolute bottom-0 left-0 w-full bg-blue-500" style={{ height: `${log.pos}%` }} />
                                  </div>
                                  <span className="text-xl font-bold text-white">{log.pos}%</span>
                              </div>
                          </div>
                      ))}
                      <div className="flex-shrink-0 w-40 flex items-center justify-center bg-slate-900/20 border-2 border-dashed border-slate-800 rounded-2xl">
                          <button className="text-[10px] font-bold text-slate-600 uppercase tracking-widest flex items-center gap-2">
                              History <ArrowRight className="w-3 h-3" />
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default GateControl;
