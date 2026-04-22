import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  Legend,
  ReferenceLine
} from 'recharts';

const StrategicPlanChart = ({ currentPlan, currentLevel }) => {
  const currentMonthIdx = new Date().getMonth();
  
  const PLAN_DATA = {
    stable: [
      { month: 'June', target: 70 },
      { month: 'July', target: 80 },
      { month: 'August', target: 90 },
      { month: 'Sept', target: 100 },
    ],
    unstable: [
      { month: 'June', target: 78 },
      { month: 'July', target: 83 },
      { month: 'August', target: 90 },
      { month: 'Sept', target: 100 },
    ]
  };

  const data = PLAN_DATA[currentPlan] || PLAN_DATA.stable;
  
  // Add actual data point for the current month if it's within the monsoon range
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'August', 'Sept', 'Oct', 'Nov', 'Dec'];
  const currentMonthName = months[currentMonthIdx];
  
  const displayData = data.map(item => ({
    ...item,
    actual: item.month === currentMonthName ? currentLevel : null
  }));

  return (
    <div className="glass-panel rounded-[2rem] p-8 border border-slate-800/50 h-[320px] flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-1">Monsoon Target Monitor</h3>
          <p className="text-xs text-slate-400">Strategic Plan vs Real-time Level</p>
        </div>
        <div className={`px-2 py-1 ${currentPlan === 'stable' ? 'bg-blue-500/10 border-blue-500/20 text-blue-500' : 'bg-orange-500/10 border-orange-500/20 text-orange-500'} border rounded-md`}>
          <span className="text-[10px] font-bold uppercase tracking-widest">{currentPlan.toUpperCase()} MODE</span>
        </div>
      </div>

      <div className="flex-1 w-full -ml-6 -mb-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={displayData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
            <XAxis 
              dataKey="month" 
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
              cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
              contentStyle={{ 
                backgroundColor: '#0f172a', 
                border: '1px solid #1e293b',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 'bold',
                color: '#f8fafc'
              }}
            />
            <Legend verticalAlign="top" height={36} iconType="circle" />
            <Bar 
              name="Target (%)"
              dataKey="target" 
              fill={currentPlan === 'stable' ? '#3b82f6' : '#f97316'} 
              radius={[4, 4, 0, 0]} 
              barSize={20}
              fillOpacity={0.4}
            />
            <Bar 
              name="Current Actual (%)"
              dataKey="actual" 
              fill="#10b981" 
              radius={[4, 4, 0, 0]} 
              barSize={20}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StrategicPlanChart;
