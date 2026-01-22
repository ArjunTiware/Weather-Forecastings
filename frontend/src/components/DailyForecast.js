import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Wind, Droplets, Gauge, Eye } from 'lucide-react';
import { format } from 'date-fns';

export default function DailyForecast({ data }) {
  if (!data || !data.list) return null;

  // Group forecast by day and get daily min/max
  const dailyForecasts = [];
  const groupedByDay = {};

  data.list.forEach((item) => {
    const date = format(new Date(item.dt * 1000), 'yyyy-MM-dd');
    if (!groupedByDay[date]) {
      groupedByDay[date] = [];
    }
    groupedByDay[date].push(item);
  });

  Object.entries(groupedByDay).forEach(([date, items]) => {
    const temps = items.map(i => i.main.temp);
    const maxTemp = Math.max(...temps);
    const minTemp = Math.min(...temps);
    
    // Use midday forecast for icon and description
    const middayItem = items.find(i => {
      const hour = new Date(i.dt * 1000).getHours();
      return hour >= 12 && hour <= 15;
    }) || items[0];

    dailyForecasts.push({
      date,
      maxTemp,
      minTemp,
      weather: middayItem.weather[0],
      details: items,
      avgHumidity: Math.round(items.reduce((sum, i) => sum + i.main.humidity, 0) / items.length),
      avgWindSpeed: (items.reduce((sum, i) => sum + i.wind.speed, 0) / items.length).toFixed(1),
      avgPressure: Math.round(items.reduce((sum, i) => sum + i.main.pressure, 0) / items.length),
    });
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="glass rounded-3xl p-6 shadow-2xl"
      data-testid="daily-forecast"
    >
      <h3 className="text-2xl font-semibold text-white mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>
        7-Day Forecast
      </h3>

      <div className="space-y-3">
        {dailyForecasts.slice(0, 7).map((day, index) => (
          <DayCard key={`${day.date}-${index}`} day={day} index={index} />
        ))}
      </div>
    </motion.div>
  );
}

function DayCard({ day, index }) {
  const [expanded, setExpanded] = useState(false);
  const iconUrl = `https://openweathermap.org/img/wn/${day.weather.icon}@2x.png`;
  const date = new Date(day.date);
  const dayName = index === 0 ? 'Today' : format(date, 'EEEE');
  const dateStr = format(date, 'MMM d');

  return (
    <div
      className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all"
      data-testid={`daily-card-${index}`}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-6 py-4 flex items-center justify-between text-white"
        data-testid={`daily-card-toggle-${index}`}
      >
        <div className="flex items-center gap-4 flex-1">
          <div className="w-20 text-left">
            <p className="font-semibold text-lg">{dayName}</p>
            <p className="text-sm text-white/60">{dateStr}</p>
          </div>
          
          <img src={iconUrl} alt={day.weather.description} className="w-12 h-12" />
          
          <p className="text-sm text-white/70 capitalize flex-1 text-left">
            {day.weather.description}
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex gap-3 text-lg font-semibold">
            <span>{Math.round(day.maxTemp)}°</span>
            <span className="text-white/50">{Math.round(day.minTemp)}°</span>
          </div>
          
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-5 h-5 text-white/60" />
          </motion.div>
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-white/10"
            data-testid={`daily-card-details-${index}`}
          >
            <div className="px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              <DetailItem
                icon={<Droplets className="w-5 h-5" />}
                label="Humidity"
                value={`${day.avgHumidity}%`}
              />
              <DetailItem
                icon={<Wind className="w-5 h-5" />}
                label="Wind"
                value={`${day.avgWindSpeed} m/s`}
              />
              <DetailItem
                icon={<Gauge className="w-5 h-5" />}
                label="Pressure"
                value={`${day.avgPressure} hPa`}
              />
              <DetailItem
                icon={<Eye className="w-5 h-5" />}
                label="Condition"
                value={day.weather.main}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DetailItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-white/60">{icon}</div>
      <div>
        <p className="text-xs text-white/60">{label}</p>
        <p className="text-sm font-semibold text-white">{value}</p>
      </div>
    </div>
  );
}