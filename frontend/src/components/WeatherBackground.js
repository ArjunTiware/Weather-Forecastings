import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const backgroundImages = {
  'clear-day': 'https://images.pexels.com/photos/33683959/pexels-photo-33683959.jpeg',
  'clear-night': 'https://images.pexels.com/photos/3222255/pexels-photo-3222255.jpeg',
  'clouds': 'https://images.pexels.com/photos/11099732/pexels-photo-11099732.jpeg',
  'rain': 'https://images.pexels.com/photos/11099732/pexels-photo-11099732.jpeg',
  'drizzle': 'https://images.pexels.com/photos/11099732/pexels-photo-11099732.jpeg',
  'snow': 'https://images.pexels.com/photos/1571442/pexels-photo-1571442.jpeg',
  'mist': 'https://images.pexels.com/photos/1292115/pexels-photo-1292115.jpeg',
  'fog': 'https://images.pexels.com/photos/1292115/pexels-photo-1292115.jpeg',
  'haze': 'https://images.pexels.com/photos/1292115/pexels-photo-1292115.jpeg',
  'default': 'https://images.pexels.com/photos/33683959/pexels-photo-33683959.jpeg'
};

export default function WeatherBackground({ weather }) {
  const [backgroundImage, setBackgroundImage] = useState(backgroundImages.default);
  const [weatherType, setWeatherType] = useState('default');

  useEffect(() => {
    if (!weather) return;

    const condition = weather.main.toLowerCase();
    const icon = weather.icon;
    const isNight = icon.includes('n');

    let bg = backgroundImages.default;
    let type = 'default';

    if (condition === 'clear') {
      bg = isNight ? backgroundImages['clear-night'] : backgroundImages['clear-day'];
      type = isNight ? 'clear-night' : 'clear-day';
    } else if (condition === 'clouds') {
      bg = backgroundImages.clouds;
      type = 'clouds';
    } else if (condition === 'rain') {
      bg = backgroundImages.rain;
      type = 'rain';
    } else if (condition === 'drizzle') {
      bg = backgroundImages.drizzle;
      type = 'drizzle';
    } else if (condition === 'snow') {
      bg = backgroundImages.snow;
      type = 'snow';
    } else if (['mist', 'fog', 'haze'].includes(condition)) {
      bg = backgroundImages.fog;
      type = 'fog';
    }

    setBackgroundImage(bg);
    setWeatherType(type);
  }, [weather]);

  return (
    <>
      {/* Background Image */}
      <motion.div
        key={backgroundImage}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="weather-background"
        style={{
          backgroundImage: `url(${backgroundImage})`
        }}
      />

      {/* Weather Animations */}
      {weatherType === 'rain' && <RainAnimation />}
      {weatherType === 'drizzle' && <RainAnimation light />}
      {weatherType === 'snow' && <SnowAnimation />}
      {weatherType === 'clouds' && <CloudsAnimation />}
      {weatherType === 'clear-night' && <StarsAnimation />}
    </>
  );
}

function RainAnimation({ light = false }) {
  const drops = Array.from({ length: light ? 50 : 100 });

  return (
    <div className="rain-container">
      {drops.map((_, i) => (
        <div
          key={i}
          className="rain"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${light ? 1.5 : 1}s`,
            opacity: light ? 0.3 : 0.6
          }}
        />
      ))}
    </div>
  );
}

function SnowAnimation() {
  const flakes = Array.from({ length: 50 });

  return (
    <div className="snow-container">
      {flakes.map((_, i) => (
        <div
          key={i}
          className="snow"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${8 + Math.random() * 4}s`,
            width: `${5 + Math.random() * 5}px`,
            height: `${5 + Math.random() * 5}px`
          }}
        />
      ))}
    </div>
  );
}

function CloudsAnimation() {
  const clouds = Array.from({ length: 5 });

  return (
    <div className="clouds-container">
      {clouds.map((_, i) => (
        <div
          key={i}
          className="cloud"
          style={{
            top: `${10 + Math.random() * 40}%`,
            width: `${100 + Math.random() * 100}px`,
            height: `${40 + Math.random() * 20}px`,
            animationDelay: `${i * 5}s`,
            animationDuration: `${30 + Math.random() * 20}s`
          }}
        />
      ))}
    </div>
  );
}

function StarsAnimation() {
  const stars = Array.from({ length: 100 });

  return (
    <div className="stars-container">
      {stars.map((_, i) => (
        <div
          key={i}
          className="star"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  );
}