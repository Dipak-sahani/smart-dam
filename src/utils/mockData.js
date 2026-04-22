import { format, subHours, startOfHour } from 'date-fns';

export const generateHistoricalData = (currentValue, count = 24, variance = 2) => {
  const data = [];
  const now = new Date();
  
  for (let i = count - 1; i >= 0; i--) {
    const time = subHours(now, i);
    // Add some random noise but keep it close to the current value trend
    const noise = (Math.random() - 0.5) * variance;
    const value = Math.max(0, currentValue + noise - (i * 0.1)); // Slight downward trend for history
    
    data.push({
      time: format(time, 'HH:mm'),
      value: parseFloat(value.toFixed(2))
    });
  }
  
  return data;
};

export const monthlyPredictions = [
  { month: 'Apr', risk: 18, color: '#10b981' },
  { month: 'May', risk: 32, color: '#eab308' },
  { month: 'Jun', risk: 68, color: '#ef4444' },
  { month: 'Jul', risk: 55, color: '#f97316' },
  { month: 'Aug', risk: 38, color: '#f97316' },
  { month: 'Sep', risk: 22, color: '#10b981' },
];
