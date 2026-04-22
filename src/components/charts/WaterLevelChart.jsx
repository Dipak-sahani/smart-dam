import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { generateHistoricalData } from '../../utils/mockData';

const WaterLevelChart = ({ data }) => {

  return (
    <div className="glass-panel rounded-4xl p-8 border border-slate-800/50 h-[320px] flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-1">Water Level - Last 24 Hours</h3>
          <p className="text-xs text-slate-400">Real-time monitoring from dam sensors</p>
        </div>
        <div className="flex items-center gap-2 px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded-md">
          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Live</span>
        </div>
      </div>

      <div className="flex-1 w-full -ml-6 -mb-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1e63e9" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#1e63e9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }}
              domain={[0, 100]}
              dx={-10}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #1e293b',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 'bold',
                color: '#f8fafc'
              }}
              itemStyle={{ color: '#3b82f6' }}
              cursor={{ stroke: '#3b82f6', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="water"
              stroke="#1e63e9"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorWater)"
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WaterLevelChart;
