import { motion } from 'framer-motion';
import { format } from 'date-fns';

export default function HourlyForecast({ data }) {
  if (!data || !data.list) return null;

  // Get next 24 hours (8 items x 3-hour intervals)
  const hourlyData = data.list.slice(0, 8);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="glass rounded-3xl p-6 shadow-2xl"
      data-testid="hourly-forecast"
    >
      <h3 className="text-2xl font-semibold text-white mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>
        Hourly Forecast
      </h3>
      
      <div className="overflow-x-auto">
        <div className="flex gap-4 pb-2">
          {hourlyData.map((item, index) => {
            const time = new Date(item.dt * 1000);
            const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;
            
            return (
              <div
                key={item.dt}
                data-testid={`hourly-item-${index}`}
                className="flex flex-col items-center gap-2 min-w-[100px] bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-all"
              >
                <p className="text-white/80 text-sm font-medium">
                  {index === 0 ? 'Now' : format(time, 'HH:mm')}
                </p>
                <img
                  src={iconUrl}
                  alt={item.weather[0].description}
                  className="w-12 h-12"
                />
                <p className="text-2xl font-bold text-white">
                  {Math.round(item.main.temp)}°
                </p>
                <p className="text-xs text-white/60 capitalize text-center">
                  {item.weather[0].description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}