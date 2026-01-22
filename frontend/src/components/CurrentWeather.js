import { motion } from 'framer-motion';
import { Cloud, Wind, Droplets, Eye, Gauge, Sunrise, Sunset } from 'lucide-react';

export default function CurrentWeather({ data }) {
  if (!data) return null;

  const { main, weather, wind, name } = data;
  const weatherCondition = weather[0];
  const iconUrl = `https://openweathermap.org/img/wn/${weatherCondition.icon}@4x.png`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass rounded-3xl p-8 md:p-12 shadow-2xl"
      data-testid="current-weather"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Main Temperature */}
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-white/80 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {name}
          </h2>
          <div className="flex items-start gap-4">
            <img src={iconUrl} alt={weatherCondition.description} className="w-32 h-32 md:w-40 md:h-40" />
            <div>
              <div className="text-7xl md:text-8xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {Math.round(main.temp)}°
              </div>
              <p className="text-xl md:text-2xl text-white/70 capitalize mt-2">
                {weatherCondition.description}
              </p>
            </div>
          </div>
          <div className="mt-6 flex gap-6 text-white/80">
            <div>
              <p className="text-sm text-white/60">Feels like</p>
              <p className="text-2xl font-semibold">{Math.round(main.feels_like)}°</p>
            </div>
            <div>
              <p className="text-sm text-white/60">High / Low</p>
              <p className="text-2xl font-semibold">
                {Math.round(main.temp_max)}° / {Math.round(main.temp_min)}°
              </p>
            </div>
          </div>
        </div>

        {/* Right: Weather Details */}
        <div className="grid grid-cols-2 gap-4">
          <WeatherDetailCard
            icon={<Wind className="w-6 h-6" />}
            label="Wind Speed"
            value={`${wind.speed} m/s`}
          />
          <WeatherDetailCard
            icon={<Droplets className="w-6 h-6" />}
            label="Humidity"
            value={`${main.humidity}%`}
          />
          <WeatherDetailCard
            icon={<Gauge className="w-6 h-6" />}
            label="Pressure"
            value={`${main.pressure} hPa`}
          />
          <WeatherDetailCard
            icon={<Cloud className="w-6 h-6" />}
            label="Conditions"
            value={weatherCondition.main}
          />
        </div>
      </div>
    </motion.div>
  );
}

function WeatherDetailCard({ icon, label, value }) {
  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10" data-testid={`detail-${label.toLowerCase().replace(' ', '-')}`}>
      <div className="text-white/60 mb-2">{icon}</div>
      <p className="text-sm text-white/60">{label}</p>
      <p className="text-xl font-semibold text-white mt-1">{value}</p>
    </div>
  );
}