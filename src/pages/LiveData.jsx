import StatCard from '../components/StatCard';
import { Database, Droplets, Waves, CloudRain } from 'lucide-react';
import { format } from 'date-fns';

const LiveData = ({ damData, weather }) => {

  return (
    <div className="px-10 pb-10 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Live Sensor Data</h2>
          <p className="text-slate-400">Direct real-time feed from IoT Gateway</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">System Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <StatCard
          title="Dam Water"
          value={damData.water.toString()}
          unit="%"
          icon={Droplets}
          status="Live"
          color="blue"
        />
        <StatCard
          title="River Level (10KM)"
          value={damData.riverWater.toString()}
          unit="%"
          icon={Waves}
          status="Downstream"
          color="indigo"
        />
        <StatCard
          title="Soil 1"
          value={damData.soil1.toString()}
          unit="%"
          icon={Database}
          status="Live"
          color="emerald"
        />
        <StatCard
          title="Soil 2"
          value={damData.soil2.toString()}
          unit="%"
          icon={Database}
          status="Live"
          color="amber"
        />
        <StatCard
          title="Current Rain"
          value={damData.rain.toString()}
          unit="mm"
          icon={CloudRain}
          status="Active"
          color="orange"
        />
      </div>

      <div className="glass-panel p-10 rounded-[3rem] border border-slate-800/50 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-6">
              <Database className="w-8 h-8 text-slate-600" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Extended Parameters</h3>
          <p className="text-slate-500 max-w-md text-sm">
              Connect additional IoT sensors for Hydrostatic Pressure, Turbidity, and Vibration to see live data here.
          </p>
      </div>
    </div>
  );
};

export default LiveData;
