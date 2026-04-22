import React from 'react';
import StatCard from '../components/StatCard';
import WaterLevelChart from '../components/charts/WaterLevelChart';
import RiverLevelChart from '../components/charts/RiverLevelChart';
import SoilMoistureChart from '../components/charts/SoilMoistureChart';
import StrategicPlanChart from '../components/charts/StrategicPlanChart';
import GateStatus from '../components/widgets/GateStatus';
import DamCapacityIndicator from '../components/widgets/DamCapacityIndicator';
import AlertsList from '../components/widgets/AlertsList';
import { Waves, Droplets, CloudRain, Zap } from 'lucide-react';
import { format } from 'date-fns';

const Dashboard = ({ damData, weather, historyData, monsoonPlan, waterStatus, PLAN_TARGETS }) => {
  return (
    <div className="px-10 pb-10 space-y-8">
      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <StatCard
          title="Dam Water Level"
          value={damData.water.toString()}
          unit="%"
          icon={Waves}
          subLabel={`Ideal: ${(PLAN_TARGETS[monsoonPlan] || PLAN_TARGETS.stable)[new Date().getMonth()] || PLAN_TARGETS.default}%`}
          subValue={`${monsoonPlan.toUpperCase()} PLAN`}
          status={waterStatus.label}
          statusType={waterStatus.type}
          color={waterStatus.color}
        />
        <StatCard
          title="River Level (10KM)"
          value={damData.riverWater.toString()}
          unit="%"
          icon={Waves}
          subLabel="Downstream Check"
          subValue={damData.riverWater > 80 ? 'HIGH RISK' : 'STABLE'}
          status={damData.riverWater > 80 ? 'Warning' : 'Normal'}
          color={damData.riverWater > 80 ? 'orange' : 'indigo'}
        />
        <StatCard
          title="Soil Moisture 1"
          value={damData.soil1.toString()}
          unit="%"
          icon={Droplets}
          subLabel="Primary Sensor"
          subValue={format(new Date(), 'hh:mm:ss a')}
          status="Normal"
          color="emerald"
        />
        <StatCard
          title="Soil Moisture 2"
          value={damData.soil2.toString()}
          unit="%"
          icon={Droplets}
          subLabel="Secondary Sensor"
          subValue="Telemetry Active"
          status="Normal"
          color="amber"
        />
        <StatCard
          title="Weather"
          value={`${weather.temp}°C`}
          unit={`| ${weather.humidity}%`}
          icon={CloudRain}
          subLabel={weather.locationName}
          subValue={`${weather.condition}: ${weather.precip}`}
          color="orange"
        />
        <StatCard
          title="Compliance"
          value={Math.abs(damData.water - ((PLAN_TARGETS[monsoonPlan] || PLAN_TARGETS.stable)[new Date().getMonth()] || PLAN_TARGETS.default)) <= 5 ? "HIGH" : "LOW"}
          unit="Match"
          icon={Zap}
          subLabel="Plan Adherence"
          subValue={`Mode: ${monsoonPlan.toUpperCase()}`}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <WaterLevelChart data={historyData} />
          <RiverLevelChart data={historyData} />
          <div className="md:col-span-2">
            <SoilMoistureChart data={historyData} />
          </div>
        </div>
        <div className="lg:col-span-1">
          <GateStatus gateOpen={damData.gate} />
        </div>
      </div>

      {/* Bottom Widgets Row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <StrategicPlanChart currentPlan={monsoonPlan} currentLevel={damData.water} />
        </div>
        <div className="lg:col-span-2">
          <DamCapacityIndicator waterLevel={damData.water} />
        </div>
        <div className="lg:col-span-1">
          <AlertsList />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
