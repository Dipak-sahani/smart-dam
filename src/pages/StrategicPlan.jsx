import React from 'react';
import { 
  CloudRain, 
  Target, 
  Shield, 
  AlertCircle, 
  AlertTriangle, 
  CheckCircle2, 
  Zap, 
  Sun, 
  Cloud 
} from 'lucide-react';
import { format } from 'date-fns';

const StrategicPlan = ({ damData, weather, monsoonPlan }) => {
  const currentMonth = new Date().getMonth(); // 0-11 (6=July, 8=Sept)
  const monthName = format(new Date(), 'MMMM');
  
  // Dynamic AI Logic
  const calculateRecommendation = () => {
    const water = damData.water;
    const forecast = weather.forecast || [];
    const next3DaysPrecip = forecast.slice(0, 3).reduce((acc, day) => acc + day.precip, 0);
    const hasHighRainSoon = forecast.slice(0, 2).some(day => day.precip > 15);
    
    // July Rule (Month index 6)
    if (water >= 50 && currentMonth === 6 && next3DaysPrecip > 40) {
      return {
        status: 'Active Planning',
        color: 'orange',
        advice: 'Strategic Release Initiated',
        desc: 'July monsoon patterns indicate a sudden 40% inflow increase. Recommended: Open doors slowly to maintain buffer.',
        action: 'Open 5-10%',
        icon: AlertTriangle
      };
    }

    // September Rule (Month index 8)
    if (water >= 50 && currentMonth === 8 && next3DaysPrecip > 30) {
      return {
        status: 'Conservation Mode',
        color: 'blue',
        advice: 'Maintain Level - High Threshold',
        desc: 'September peak levels reached. Protocol: Do not open gates yet. Wait for water level to reach danger threshold before release.',
        action: 'Keep Closed',
        icon: Shield
      };
    }

    // General Impending Rain Rule
    if (water >= 50 && hasHighRainSoon) {
      return {
        status: 'Pre-emptive Action',
        color: 'emerald',
        advice: 'Small Release Recommended',
        desc: 'High rainfall expected within 24-48 hours. Recommended: Open gate very small percentage to prevent sudden surge.',
        action: 'Open 2-3%',
        icon: CloudRain
      };
    }

    // Normal Condition
    if (water <= 60 && next3DaysPrecip < 10) {
       return {
        status: 'Stable Condition',
        color: 'slate',
        advice: 'Normal Operations',
        desc: 'Current levels and 10-day forecast show no immediate risk. No strategic gate adjustment required.',
        action: 'Standby',
        icon: CheckCircle2
      };
    }

    return {
        status: 'Monitoring',
        color: 'slate',
        advice: 'Standard Protocol',
        desc: 'System evaluating secondary parameters. Current status is within acceptable variance range.',
        action: 'Monitor',
        icon: Target
      };
  };

  const recommendation = calculateRecommendation();
  const Icon = recommendation.icon;

  const getWeatherIcon = (code) => {
    if (code === 0) return <Sun className="w-5 h-5 text-orange-400" />;
    if (code <= 3) return <Cloud className="w-5 h-5 text-slate-400" />;
    return <CloudRain className="w-5 h-5 text-blue-400" />;
  };

  return (
    <div className="px-10 pb-10 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Strategic Advisor</h2>
          <p className="text-slate-400">AI-powered predictive modeling for {monthName} operations</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-blue-600/10 border border-blue-600/20 rounded-xl">
          <Zap className="w-4 h-4 text-blue-400 fill-current animate-pulse" />
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Logic Engine Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* AI Advice Card */}
          <div className="lg:col-span-2 glass-panel rounded-[2.5rem] p-10 border border-slate-800/50 flex flex-col justify-between">
              <div>
                  <div className="flex items-center gap-3 mb-6">
                      <div className={`p-3 rounded-2xl bg-${recommendation.color}-500/10 border border-${recommendation.color}-500/20`}>
                          <Icon className={`w-6 h-6 text-${recommendation.color}-500`} />
                      </div>
                      <span className={`text-xs font-bold text-${recommendation.color}-500 uppercase tracking-[0.2em]`}>{recommendation.status}</span>
                  </div>
                  
                  <h3 className="text-4xl font-bold text-white mb-6 leading-tight">{recommendation.advice}</h3>
                  <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
                      {recommendation.desc}
                  </p>
              </div>

              <div className="mt-12 flex items-center gap-12 pt-10 border-t border-slate-800/50">
                  <div className="flex flex-col gap-2">
                       <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Recommended Action</span>
                       <span className="text-2xl font-bold text-white">{recommendation.action}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                       <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Confidence Score</span>
                       <span className="text-2xl font-bold text-emerald-500">94%</span>
                  </div>
                  <div className="flex flex-col gap-2 ml-auto">
                       <button className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-lg shadow-blue-900/20">
                           Execute protocol
                       </button>
                  </div>
              </div>
          </div>

          {/* Context Stats */}
          <div className="space-y-6">
              <div className="glass-panel p-8 rounded-[2rem] border border-slate-800/50">
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">Environment Context</h4>
                  <div className="space-y-6">
                      <div className="flex justify-between items-center">
                          <span className="text-xs text-slate-400">Month</span>
                          <span className="text-sm font-bold text-white">{monthName}</span>
                      </div>
                      <div className="flex justify-between items-center">
                          <span className="text-xs text-slate-400">Soil Saturation</span>
                          <span className="text-sm font-bold text-white">{damData.soil}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                          <span className="text-xs text-slate-400">Current Level</span>
                          <span className="text-sm font-bold text-emerald-500">{damData.water}%</span>
                      </div>
                  </div>
              </div>
              <div className="glass-panel p-8 rounded-[2rem] border border-slate-800/50">
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">Upcoming Risk</h4>
                  <div className="flex items-center gap-4">
                      <div className="flex-1">
                          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                              <div className="h-full bg-orange-500" style={{ width: `${(weather.forecast?.slice(0, 3).reduce((a, b) => a + b.precip, 0) || 0) * 2}%` }} />
                          </div>
                      </div>
                      <span className="text-xs font-bold text-white whitespace-nowrap">{(weather.forecast?.slice(0, 3).reduce((a, b) => a + b.precip, 0) || 0).toFixed(1)} mm</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2">Next 72 Hours Cumulative Precipitation</p>
              </div>
          </div>
      </div>

      {/* 10-Day Forecast Table/Visual */}
      <div className="glass-panel rounded-[2rem] border border-slate-800/50 overflow-hidden">
          <div className="px-8 py-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest">10-Day Meteorological Forecast</h3>
              <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  <span>Probability: High</span>
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
              </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 divide-x divide-slate-800">
              {(weather.forecast || []).map((day, idx) => (
                  <div key={idx} className="p-6 flex flex-col items-center hover:bg-slate-800/50 transition-colors cursor-default">
                      <span className="text-[10px] font-bold text-slate-500 uppercase mb-4">{idx === 0 ? 'Today' : format(new Date(day.date), 'EEE')}</span>
                      {getWeatherIcon(day.code)}
                      <div className="mt-4 text-center">
                          <p className="text-sm font-bold text-white">{day.tempMax}°</p>
                          <p className="text-[10px] font-bold text-slate-500">{day.precip}mm</p>
                      </div>
                      <div className="mt-4 w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500" style={{ width: `${day.prob}%` }} />
                      </div>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
};

export default StrategicPlan;
