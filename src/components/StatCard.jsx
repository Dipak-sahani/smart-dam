import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const StatCard = ({
  title,
  value,
  unit,
  subValue,
  subLabel,
  icon: Icon,
  status,
  statusType = 'success',
  color
}) => {
  return (
    <div className="glass-panel rounded-4xl p-6 border border-slate-800/50 hover:border-slate-700/50 transition-all duration-300 group overflow-hidden relative">
      <div className={`absolute top-0 right-0 w-32 h-32 bg-${color}-500/5 blur-3xl -mr-16 -mt-16 group-hover:bg-${color}-500/10 transition-all duration-500`} />

      <div className="flex items-start justify-between relative z-10">
        <div className="flex gap-4">
          <div className={cn(
            "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300",
            `bg-${color}-500/10 text-${color}-400 group-hover:scale-110 shadow-inner`
          )}>
            <Icon className="w-7 h-7" />
          </div>

          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
              {unit && <span className="text-lg font-medium text-slate-500">{unit}</span>}
            </div>

            {(subValue || subLabel) && (
              <div className="mt-3 flex items-center gap-2">
                <span className="text-sm font-medium text-slate-400">{subLabel}:</span>
                <span className={cn(
                  "text-sm font-bold",
                  statusType === 'danger' ? "text-red-400" : "text-blue-400"
                )}>{subValue}</span>

                {status && (
                  <div className={cn(
                    "ml-2 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider",
                    statusType === 'success' ? "bg-green-500/10 text-green-500" :
                      statusType === 'warning' ? "bg-orange-500/10 text-orange-500" :
                        statusType === 'danger' ? "bg-red-500/10 text-red-500" :
                          "bg-blue-500/10 text-blue-500"
                  )}>
                    {status}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
