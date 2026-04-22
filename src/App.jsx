import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { subscribeToDamStats, subscribeToHistory } from './lib/firebase';
import { format } from 'date-fns';
import { Bell, X } from 'lucide-react';

// Pages
import Dashboard from './pages/Dashboard';
import LiveData from './pages/LiveData';
import HistoryGraphs from './pages/HistoryGraphs';
import GateControl from './pages/GateControl';
import StrategicPlan from './pages/StrategicPlan';
import AlertsPage from './pages/AlertsPage';
import AIInsights from './pages/AIInsights';

const DEFAULT_DAMS = [
  { id: 'current', name: '📍 Use Current Location', location: 'Auto-detected', coords: { lat: 21.8380, lon: 73.7483 } },
  { id: 'sardar', name: 'Sardar Sarovar', location: 'Gujarat', coords: { lat: 21.8380, lon: 73.7483 } },
  { id: 'bhakra', name: 'Bhakra Dam', location: 'Himachal Pradesh', coords: { lat: 31.4116, lon: 76.4356 } },
  { id: 'hirakud', name: 'Hirakud Dam', location: 'Odisha', coords: { lat: 21.5304, lon: 83.8690 } },
  { id: 'tehri', name: 'Tehri Dam', location: 'Uttarakhand', coords: { lat: 30.3781, lon: 78.4800 } },
  { id: 'tungabhadra', name: 'Tungabhadra', location: 'Karnataka', coords: { lat: 15.2651, lon: 76.3353 } },
];

const App = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [monsoonPlan, setMonsoonPlan] = useState('stable');
  const [damsList, setDamsList] = useState(() => {
    const saved = localStorage.getItem('smart_dam_locations');
    return saved ? JSON.parse(saved) : DEFAULT_DAMS;
  });
  const [selectedDam, setSelectedDam] = useState(damsList[0]);
  const [notifications, setNotifications] = useState([]);

  // Persistence
  useEffect(() => {
    localStorage.setItem('smart_dam_locations', JSON.stringify(damsList));
  }, [damsList]);

  const handleAddDam = (newDam) => {
    const damObj = {
      ...newDam,
      id: `custom-${Date.now()}`,
      location: 'Custom Location'
    };
    setDamsList(prev => [...prev, damObj]);
    setSelectedDam(damObj);
  };

  const handleDeleteDam = (id) => {
    if (id === 'current') return; // Protect default
    setDamsList(prev => {
      const filtered = prev.filter(d => d.id !== id);
      if (selectedDam.id === id) setSelectedDam(filtered[0]);
      return filtered;
    });
  };

  const [damData, setDamData] = useState({
    gate: 0,
    rain: 0,
    soil1: 45,
    soil2: 40,
    water: 25,
    riverWater: 0 // New River Monitoring (10KM)
  });

  const [weather, setWeather] = useState({
    temp: 25,
    humidity: 82,
    condition: 'Light Rain',
    precip: '12.4 mm',
    rainProbability: 18,
    locationName: 'Narmada River'
  });

  const [historyData, setHistoryData] = useState([]);

  // Strategic Targets
  const PLAN_TARGETS = {
    stable: { 5: 70, 6: 80, 7: 90, 8: 100 },
    unstable: { 5: 78, 6: 83, 7: 90, 8: 100 },
    default: 60
  };

  const getWaterStatus = () => {
    const currentMonth = new Date().getMonth();
    const targets = PLAN_TARGETS[monsoonPlan] || PLAN_TARGETS.stable;
    const ideal = targets[currentMonth] || PLAN_TARGETS.default;
    const diff = damData.water - ideal;

    if (Math.abs(diff) <= 3) return { label: 'Optimal', color: 'emerald', type: 'success' };
    if (diff > 3) return { label: 'High Level', color: 'orange', type: 'warning' };
    return { label: 'Below Target', color: 'blue', type: 'info' };
  };

  const waterStatus = getWaterStatus();

  // Alert Checking Logic
  useEffect(() => {
    // Dam Alerts
    if (damData.water > 90) {
      addNotification('CRITICAL: Dam Level above 90% capacity!', 'danger');
    } else if (damData.water > 80) {
      addNotification('WARNING: Dam Level rising fast (80%+)', 'warning');
    }

    // River Alerts (10KM Downstream)
    if (damData.riverWater > 80) {
      addNotification('WARNING: River Level (10KM) exceeds 80%!', 'warning');
    } else if (damData.riverWater > 50) {
      addNotification('INFO: River Level (10KM) past 50% threshold', 'info');
    } else if (damData.riverWater > 30) {
      addNotification('INFO: River Level (10KM) rising (30%)', 'info');
    }

    // EMERGENCY EVACUATION LOGIC
    // Rules: Dam > 95% AND Gates Open AND River > 90%
    if (damData.water > 95 && damData.gate > 0 && damData.riverWater > 90) {
      addNotification('🚨 CRITICAL: EMERGENCY! EVACUATE/MIGRATE DOWNSTREAM POPULATION IMMEDIATELY!', 'danger');
    }
  }, [damData.water, damData.riverWater, damData.gate]);

  const addNotification = (message, type) => {
    // Prevent duplicate active notifications with same message
    if (notifications.some(n => n.message === message)) return;

    const id = Date.now();
    setNotifications(prev => [{ id, message, type }, ...prev].slice(0, 3));

    // Auto-remove after 15 seconds for visibility
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 15000);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Firebase Real-time Subscription
  useEffect(() => {
    const unsubscribeStatus = subscribeToDamStats((data) => {
      if (data) {
        // Debugging logs to identify correct Firebase keys
        console.log("Firebase Status Data:", data);

        setDamData(prev => ({
          ...prev,
          gate: data.gatePercent !== undefined ? data.gatePercent : (data.gate !== undefined ? data.gate : prev.gate),
          rain: data.rain !== undefined ? data.rain : prev.rain,
          soil1: data.soil1 !== undefined ? data.soil1 : (data.soil !== undefined ? data.soil : prev.soil1),
          soil2: data.soil2 !== undefined ? data.soil2 : prev.soil2,
          water: data.waterPercent !== undefined ? data.waterPercent : (data.waterLevel !== undefined ? data.waterLevel : (data.water !== undefined ? data.water : prev.water)),
          // Robust mapping for riverWater with multiple possible keys
          riverWater: data.waterPercent_2 !== undefined ? data.waterPercent_2 :
            (data.waterPercent2 !== undefined ? data.waterPercent2 :
              (data.riverWater !== undefined ? data.riverWater :
                (data.riverPercent !== undefined ? data.riverPercent :
                  (data.waterLevel_2 !== undefined ? data.waterLevel_2 : 0))))
        }));
      }
    });

    const unsubscribeHistory = subscribeToHistory((data) => {
      if (data) {
        console.log("Firebase History Data Snapshot:", data);

        const formattedHistory = Object.values(data)
          .filter(item => item.timestamp && (item.waterPercent !== undefined || item.waterPercent_2 !== undefined || item.riverWater !== undefined || item.soil !== undefined || item.soil1 !== undefined || item.soil2 !== undefined))
          .sort((a, b) => a.timestamp - b.timestamp)
          .map(item => ({
            time: format(new Date(Number(item.timestamp) * 1000), 'HH:mm'),
            water: Number(item.waterPercent || item.waterLevel || 0),
            riverWater: Number(item.waterPercent_2 || item.waterPercent2 || item.riverWater || item.riverPercent || 0),
            soil1: Number(item.soil1 || item.soil || 0),
            soil2: Number(item.soil2 || 0)
          }));

        console.log("Final Formatted History Data:", formattedHistory);
        setHistoryData(formattedHistory);
      }
    });

    return () => {
      unsubscribeStatus();
      unsubscribeHistory();
    };
  }, []);

  // console.log(damData);


  // Weather API Integration
  useEffect(() => {
    const fetchWeather = async (latitude, longitude) => {
      try {
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relativehumidity_2m,precipitation&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&forecast_days=10`
        );
        const weatherData = await weatherRes.json();

        let locationName = selectedDam.name;
        try {
          const geoRes = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`,
            { headers: { 'User-Agent': 'SmartDamApp/1.0' } }
          );
          const geoData = await geoRes.json();
          if (geoData && geoData.display_name) {
            const addr = geoData.address;
            locationName = addr.city || addr.town || addr.village || addr.county || addr.state || selectedDam.name;
          }
        } catch (geoError) {
          console.error("Geocoding failed:", geoError);
        }

        if (weatherData.current_weather) {
          // Process Forecast
          const forecast = weatherData.daily ? weatherData.daily.time.map((time, i) => ({
            date: time,
            code: weatherData.daily.weathercode[i],
            tempMax: Math.round(weatherData.daily.temperature_2m_max[i]),
            tempMin: Math.round(weatherData.daily.temperature_2m_min[i]),
            precip: weatherData.daily.precipitation_sum[i],
            prob: weatherData.daily.precipitation_probability_max[i]
          })) : [];

          setWeather({
            temp: Math.round(weatherData.current_weather.temperature),
            humidity: weatherData.hourly.relativehumidity_2m[0],
            condition: getWeatherCondition(weatherData.current_weather.weathercode),
            precip: `${weatherData.hourly.precipitation[0]} mm`,
            rainProbability: forecast.length > 0 ? forecast[0].prob : 0,
            locationName: locationName,
            forecast: forecast
          });
        }
      } catch (error) {
        console.error("Failed to fetch weather:", error);
      }
    };

    const getLocationAndFetch = () => {
      if (selectedDam.id === 'current' && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            fetchWeather(position.coords.latitude, position.coords.longitude);
          },
          (error) => {
            console.warn("Geolocation failed, using default:", error.message);
            fetchWeather(21.8380, 73.7483);
          }
        );
      } else {
        fetchWeather(selectedDam.coords.lat, selectedDam.coords.lon);
      }
    };

    getLocationAndFetch();
    const weatherInterval = setInterval(getLocationAndFetch, 600000);
    return () => clearInterval(weatherInterval);
  }, [selectedDam]);

  const getWeatherCondition = (code) => {
    if (code === 0) return 'Clear Sky';
    if (code <= 3) return 'Partly Cloudy';
    if (code >= 51 && code <= 67) return 'Rainy';
    if (code >= 71 && code <= 77) return 'Snowy';
    if (code >= 80) return 'Showers';
    return 'Cloudy';
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard
          damData={damData}
          weather={weather}
          historyData={historyData}
          monsoonPlan={monsoonPlan}
          waterStatus={waterStatus}
          PLAN_TARGETS={PLAN_TARGETS}
        />;
      case 'live':
        return <LiveData damData={damData} weather={weather} />;
      case 'history':
        return <HistoryGraphs historyData={historyData} />;
      case 'gate':
        return <GateControl damData={damData} />;
      case 'plan':
        return <StrategicPlan
          damData={damData}
          weather={weather}
          monsoonPlan={monsoonPlan}
        />;
      case 'alerts':
        return <AlertsPage />;
      case 'ai':
        return <AIInsights
          damData={damData}
          weather={weather}
          selectedDam={selectedDam}
        />;
      default:
        return <Dashboard damData={damData} weather={weather} historyData={historyData} monsoonPlan={monsoonPlan} waterStatus={waterStatus} PLAN_TARGETS={PLAN_TARGETS} />;
    }
  };

  return (
    <div className="flex bg-background min-h-screen">
      {/* Global Notifications Wrapper */}
      <div className="fixed top-6 right-6 z-[60] flex flex-col gap-3 w-80">
        {notifications.map(notif => (
          <div key={notif.id} className={`glass-panel border-l-4 p-4 flex items-start gap-4 animate-in slide-in-from-right duration-300 ${notif.type === 'danger' ? 'border-red-500 bg-red-500/10' :
            notif.type === 'warning' ? 'border-orange-500 bg-orange-500/10' :
              'border-blue-500 bg-blue-500/10'
            }`}>
            <Bell className={`w-5 h-5 flex-shrink-0 ${notif.type === 'danger' ? 'text-red-500' :
              notif.type === 'warning' ? 'text-orange-500' :
                'text-blue-500'
              }`} />
            <p className="text-xs font-bold text-white flex-1">{notif.message}</p>
            <button onClick={() => removeNotification(notif.id)} className="text-slate-500 hover:text-white transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <Sidebar
        activeItem={activeView}
        setActiveItem={setActiveView}
        currentPlan={monsoonPlan}
        onPlanChange={setMonsoonPlan}
        selectedDam={selectedDam}
      />

      <main className="flex-1 ml-64 min-w-0">
        <Header
          dams={damsList}
          selectedDam={selectedDam}
          onDamChange={setSelectedDam}
          onAddDam={handleAddDam}
          onDeleteDam={handleDeleteDam}
        />

        {renderView()}

        <footer className="px-10 pb-10">
          <div className="flex items-center justify-between text-slate-500 text-[10px] uppercase tracking-[0.2em] font-bold pt-8 border-t border-slate-800/50">
            <p>© 2026 Smart Dam Monitoring System | Strategic Planning & IoT Powered</p>
            <div className="flex gap-6">
              <span>System Status: Optimal</span>
              <span>Data Refresh: 60s</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
