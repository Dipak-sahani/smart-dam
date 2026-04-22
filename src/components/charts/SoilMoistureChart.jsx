import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { generateHistoricalData } from '../../utils/mockData';

const SoilMoistureChart = ({ data }) => {

  return (
    <div className="glass-panel rounded-4xl p-8 border border-slate-800/50 h-[320px] flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-1">Soil Moisture Analysis</h3>
          <p className="text-xs text-slate-400">Sensor 1 (Emerald) & Sensor 2 (Teal)</p>
        </div>
        <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-md">
          Dual Stream
        </div>
      </div>

      <div className="flex-1 w-full -ml-6 -mb-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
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
              domain={[0, 'auto']}
              dx={-10}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #1e293b',
                borderRadius: '8px',
                fontSize: '10px',
                fontWeight: 'bold'
              }}
              labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
            />
            <Line
              type="monotone"
              dataKey="soil1"
              name="Soil 1"
              stroke="#10b981"
              strokeWidth={3}
              dot={false}
              animationDuration={1500}
            />
            <Line
              type="monotone"
              dataKey="soil2"
              name="Soil 2"
              stroke="#f59e0b"
              strokeWidth={3}
              dot={false}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SoilMoistureChart;
