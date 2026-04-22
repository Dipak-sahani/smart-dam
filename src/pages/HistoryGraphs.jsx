import React, { useState } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { Calendar, Download, Filter, Waves, Droplets, Activity } from 'lucide-react';

const HistoryGraphs = ({ historyData }) => {
    const [timeRange, setTimeRange] = useState('24h');

    const chartConfig = {
        axisTick: { fill: '#64748b', fontSize: 10, fontWeight: 600 },
        gridColor: '#1e293b',
        tooltipStyle: {
            backgroundColor: '#0f172a',
            border: '1px solid #1e293b',
            borderRadius: '12px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.4)'
        }
    };

    const handleExport = () => {
        if (!historyData || historyData.length === 0) {
            alert("No data available to export.");
            return;
        }

        const headers = ["Time", "Dam Water Level (%)", "River Level (%)", "Soil Moisture 1 (%)", "Soil Moisture 2 (%)"];
        const csvRows = historyData.map(d => [
            d.time,
            d.water,
            d.riverWater,
            d.soil1,
            d.soil2
        ].join(','));

        const csvContent = [headers.join(','), ...csvRows].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `dam_telemetry_report_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="px-10 pb-10 space-y-8 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-1">Historical Analysis</h2>
                    <p className="text-slate-400">In-depth data decomposition and trend monitoring</p>
                </div>
                <div className="flex flex-wrap gap-4">
                    <div className="flex bg-slate-900 border border-slate-800 rounded-xl p-1">
                        {['1h', '24h', '7d', '30d'].map(range => (
                            <button
                                key={range}
                                onClick={() => setTimeRange(range)}
                                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${timeRange === range ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                            >
                                {range.toUpperCase()}
                            </button>
                        ))}
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-700 transition-colors">
                        <Calendar className="w-4 h-4" />
                        Date Range
                    </button>
                    <button 
                        onClick={handleExport}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-xl text-xs font-bold text-white hover:bg-blue-500 transition-colors"
                    >
                        <Download className="w-4 h-4" />
                        Export
                    </button>
                </div>
            </div>

            {/* Dam Water Level Chart */}
            <div className="glass-panel rounded-[2.5rem] p-8 border border-slate-800/50 h-[400px] flex flex-col relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/50" />
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                            <Waves className="w-4 h-4 text-blue-400" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white tracking-wide uppercase">Dam Capacity Analysis</h3>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Main Reservoir Percentage</p>
                        </div>
                    </div>
                </div>

                <div className="flex-1 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={historyData}>
                            <defs>
                                <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartConfig.gridColor} />
                            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={chartConfig.axisTick} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={chartConfig.axisTick} dx={-10} domain={[0, 100]} />
                            <Tooltip contentStyle={chartConfig.tooltipStyle} />
                            <Area type="monotone" dataKey="water" name="Water Level" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorWater)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Integrated Soil Moisture Chart */}
            <div className="glass-panel rounded-[2.5rem] p-8 border border-slate-800/50 h-[400px] flex flex-col relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/50" />
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                            <Droplets className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white tracking-wide uppercase">Integrated Soil Analysis</h3>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Sensor 1 (Emerald) vs Sensor 2 (Teal)</p>
                        </div>
                    </div>
                </div>

                <div className="flex-1 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={historyData}>
                            <defs>
                                <linearGradient id="colorSoil1" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorSoil2" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartConfig.gridColor} />
                            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={chartConfig.axisTick} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={chartConfig.axisTick} dx={-10} domain={[0, 100]} />
                            <Tooltip contentStyle={chartConfig.tooltipStyle} />
                            <Area type="monotone" dataKey="soil1" name="Soil Moisture 1" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSoil1)" />
                            <Area type="monotone" dataKey="soil2" name="Soil Moisture 2" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#colorSoil2)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* River Water Level Chart */}
            <div className="glass-panel rounded-[2.5rem] p-8 border border-slate-800/50 h-[400px] flex flex-col relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500/50" />
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                            <Activity className="w-4 h-4 text-indigo-400" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white tracking-wide uppercase">Downstream Monitoring (10KM)</h3>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">River Discharge Levels</p>
                        </div>
                    </div>
                </div>

                <div className="flex-1 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={historyData}>
                            <defs>
                                <linearGradient id="colorRiver" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartConfig.gridColor} />
                            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={chartConfig.axisTick} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={chartConfig.axisTick} dx={-10} domain={[0, 100]} />
                            <Tooltip contentStyle={chartConfig.tooltipStyle} />
                            <Area type="monotone" dataKey="riverWater" name="River Level" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRiver)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Analytics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-panel p-6 rounded-[2rem] border border-slate-800/50 relative overflow-hidden">
                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl" />
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Avg Dam Level</h4>
                    <p className="text-2xl font-bold text-white">{(historyData.reduce((a, b) => a + (b.water || 0), 0) / (historyData.length || 1)).toFixed(1)}%</p>
                    <div className="flex items-center gap-2 mt-2">
                         <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                         <p className="text-xs text-emerald-500 font-bold">Operational: Stable</p>
                    </div>
                </div>
                <div className="glass-panel p-6 rounded-[2rem] border border-slate-800/50 relative overflow-hidden">
                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl" />
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Avg River Level</h4>
                    <p className="text-2xl font-bold text-white">{(historyData.reduce((a, b) => a + (b.riverWater || 0), 0) / (historyData.length || 1)).toFixed(1)}%</p>
                    <p className="text-xs text-blue-500 font-bold mt-2">Critical Delta Analysis</p>
                </div>
                <div className="glass-panel p-6 rounded-[2rem] border border-slate-800/50 relative overflow-hidden">
                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-red-500/5 rounded-full blur-2xl" />
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Risk Classification</h4>
                    <p className="text-2xl font-bold text-white">{historyData.some(d => d.riverWater > 80) ? 'ELEVATED' : 'NOMINAL'}</p>
                    <p className="text-xs text-slate-500 font-bold mt-2">Pattern-based evaluation</p>
                </div>
            </div>
        </div>
    );
};

export default HistoryGraphs;
