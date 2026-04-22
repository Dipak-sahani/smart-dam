import React from 'react';
import { Waves, CloudRain, ShieldCheck, ChevronRight } from 'lucide-react';

const alerts = [
  {
    icon: Waves,
    title: 'Water Level Rising Fast',
    time: '10:58 AM',
    color: 'red',
    type: 'danger'
  },
  {
    icon: CloudRain,
    title: 'Rainfall Alert',
    time: '09:24 AM',
    desc: '12.4 mm in last 3 hours',
    color: 'orange',
    type: 'warning'
  },
  {
    icon: ShieldCheck,
    title: 'System Check Completed',
    time: '08:00 AM',
    desc: 'All systems normal',
    color: 'emerald',
    type: 'success'
  }
];

const AlertsList = () => {
  return (
    <div className="glass-panel rounded-[2rem] p-8 border border-slate-800/50 flex flex-col h-[320px]">
      <div className="flex items-center justify-between mb-8">
         <h3 className="text-sm font-bold text-white uppercase tracking-widest">Alerts & Notifications</h3>
         <button className="text-[10px] font-bold text-blue-400 uppercase tracking-widest hover:text-blue-300 transition-colors">
            View All
         </button>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto pr-2 custom-scrollbar">
         {alerts.map((alert, idx) => (
           <div key={idx} className="flex items-start gap-4 group cursor-pointer">
              <div className={`p-3 rounded-xl bg-${alert.color}-500/10 border border-${alert.color}-500/20 text-${alert.color}-500 group-hover:scale-110 transition-transform`}>
                 <alert.icon className="w-5 h-5" />
              </div>
              
              <div className="flex-1 min-w-0">
                 <div className="flex items-center justify-between mb-0.5">
                    <h4 className="text-xs font-bold text-slate-100 truncate">{alert.title}</h4>
                    <span className="text-[10px] font-semibold text-slate-500 whitespace-nowrap">{alert.time}</span>
                 </div>
                 {alert.desc && <p className="text-[10px] text-slate-500 font-medium">{alert.desc}</p>}
              </div>

              <div className="self-center">
                 <ChevronRight className="w-4 h-4 text-slate-700 group-hover:text-slate-400" />
              </div>
           </div>
         ))}
      </div>
    </div>
  );
};

export default AlertsList;
