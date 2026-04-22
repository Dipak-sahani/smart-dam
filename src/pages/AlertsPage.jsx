import React from 'react';
import { Bell, Waves, CloudRain, ShieldCheck, ChevronRight, Filter, Search } from 'lucide-react';

const alertsData = [
  {
    icon: Waves,
    title: 'Critical Water Level',
    time: '12:45 PM',
    desc: 'Water level reached 92% of capacity. Strategic Plan suggests opening gates 2 & 4.',
    color: 'red',
    type: 'danger',
    date: 'Apr 20, 2026'
  },
  {
    icon: CloudRain,
    title: 'Nearby Precipitation',
    time: '09:24 AM',
    desc: '12.4 mm recorded at upstream station S-12. Expect inflow increase in 4 hours.',
    color: 'orange',
    type: 'warning',
    date: 'Apr 20, 2026'
  },
  {
    icon: ShieldCheck,
    title: 'Gate Calibration Done',
    time: '11:00 AM',
    desc: 'Regular maintenance of electronic gate sensors completed successfully.',
    color: 'emerald',
    type: 'success',
    date: 'Apr 19, 2026'
  }
];

const AlertsPage = () => {
  return (
    <div className="px-10 pb-10 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">System Alerts</h2>
          <p className="text-slate-400">Security, environmental, and mechanical notifications</p>
        </div>
        <div className="flex gap-4">
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                    type="text" 
                    placeholder="Search logs..." 
                    className="pl-12 pr-6 py-3 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-600 transition-colors"
                />
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-slate-800 border border-slate-700 rounded-2xl text-sm font-bold text-slate-300 hover:bg-slate-700 transition-colors">
                <Filter className="w-4 h-4" />
                Filter
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800/50">
              <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-red-500/10 rounded-xl">
                      <Bell className="w-4 h-4 text-red-500" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Critical</span>
              </div>
              <p className="text-3xl font-bold text-white">02</p>
              <p className="text-xs text-slate-500 mt-1">Requires Immediate Action</p>
          </div>
          <div className="glass-panel p-6 rounded-3xl border border-slate-800/50">
              <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-orange-500/10 rounded-xl">
                      <Bell className="w-4 h-4 text-orange-500" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Warning</span>
              </div>
              <p className="text-3xl font-bold text-white">14</p>
              <p className="text-xs text-slate-500 mt-1">Active Monitoring Needed</p>
          </div>
          <div className="glass-panel p-6 rounded-3xl border border-slate-800/50 md:col-span-2">
              <div className="h-full flex flex-col justify-center">
                  <h4 className="text-sm font-bold text-white mb-2 uppercase tracking-wide">Notification Settings</h4>
                  <p className="text-xs text-slate-500 mb-4">Email and SMS alerts are currently active for critical levels.</p>
                  <button className="w-fit text-[10px] font-bold text-blue-500 uppercase tracking-widest hover:text-blue-400">Manage Protocols</button>
              </div>
          </div>
      </div>

      <div className="glass-panel rounded-[2rem] border border-slate-800/50 overflow-hidden">
          <div className="p-8 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest">Alert History</h3>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Page 1 of 4</span>
          </div>
          
          <div className="divide-y divide-slate-800">
              {alertsData.map((alert, idx) => (
                  <div key={idx} className="p-8 flex items-start gap-8 hover:bg-slate-800/20 transition-colors group cursor-pointer">
                      <div className={`p-4 rounded-[1.5rem] bg-${alert.color}-500/10 border border-${alert.color}-500/20 text-${alert.color}-500 group-hover:scale-105 transition-transform`}>
                          <alert.icon className="w-6 h-6" />
                      </div>
                      
                      <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-3">
                                  <h4 className="text-lg font-bold text-white">{alert.title}</h4>
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest bg-${alert.color}-500/10 text-${alert.color}-500`}>{alert.type}</span>
                              </div>
                              <span className="text-xs font-bold text-slate-500">{alert.date} • {alert.time}</span>
                          </div>
                          <p className="text-sm text-slate-400 font-medium leading-relaxed max-w-2xl">{alert.desc}</p>
                      </div>

                      <div className="self-center">
                          <div className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center group-hover:border-slate-500 transition-colors">
                              <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-slate-300" />
                          </div>
                      </div>
                  </div>
              ))}
          </div>
          
          <div className="p-6 bg-slate-900/50 text-center border-t border-slate-800">
              <button className="text-[10px] font-bold text-slate-500 hover:text-slate-300 uppercase tracking-widest transition-colors">Load Older Notifications</button>
          </div>
      </div>
    </div>
  );
};

export default AlertsPage;
