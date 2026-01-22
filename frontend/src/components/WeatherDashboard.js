import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Loader2, Cloud, CloudRain, CloudSnow, CloudFog, Sun, Moon, Wind, Droplets, Eye, Gauge } from 'lucide-react';
import CurrentWeather from './CurrentWeather';
import HourlyForecast from './HourlyForecast';
import DailyForecast from './DailyForecast';
import TemperatureChart from './TemperatureChart';
import WeatherBackground from './WeatherBackground';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function WeatherDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  // Load weather data
  const fetchWeatherData = async (lat, lon, cityName = null) => {
    setLoading(true);
    setError(null);
    try {
      const [currentRes, forecastRes] = await Promise.all([
        axios.get(`${API}/weather/current`, {
          params: cityName ? { city: cityName } : { lat, lon }
        }),
        axios.get(`${API}/weather/forecast`, {
          params: cityName ? { city: cityName } : { lat, lon }
        })
      ]);
      
      setCurrentWeather(currentRes.data);
      setForecast(forecastRes.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to fetch weather data');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Get user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherData(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          console.error('Geolocation error:', err);
          // Default to a major city if geolocation fails
          fetchWeatherData(null, null, 'London');
        }
      );
    } else {
      // Fallback to default city
      fetchWeatherData(null, null, 'London');
    }
  }, []);

  // Search locations
  const handleSearch = async (query) => {
    if (query.length < 2) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    try {
      const response = await axios.get(`${API}/weather/search`, {
        params: { query }
      });
      setSearchResults(response.data);
      setShowResults(true);
    } catch (err) {
      console.error('Search error:', err);
    }
  };

  // Handle search input
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    handleSearch(value);
  };

  // Select location
  const selectLocation = (location) => {
    setSearchQuery(`${location.name}, ${location.country}`);
    setShowResults(false);
    fetchWeatherData(location.lat, location.lon);
  };

  // Get current location
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherData(position.coords.latitude, position.coords.longitude);
          setSearchQuery('');
        },
        (err) => {
          setError('Unable to get your location');
          setLoading(false);
        }
      );
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Dynamic Background */}
      <WeatherBackground weather={currentWeather?.weather?.[0]} />

      {/* Main Content */}
      <div className="relative z-10 p-4 md:p-8 lg:p-12">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto mb-8"
        >
          <div className="relative">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                <input
                  data-testid="search-input"
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onFocus={() => searchResults.length > 0 && setShowResults(true)}
                  placeholder="Search for a city..."
                  className="w-full bg-black/20 backdrop-blur-md border border-white/10 rounded-full pl-12 pr-6 py-3 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 shadow-lg"
                />

                {/* Search Results Dropdown */}
                <AnimatePresence>
                  {showResults && searchResults.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full mt-2 w-full bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden shadow-xl z-50"
                    >
                      {searchResults.map((location, index) => (
                        <button
                          data-testid={`location-result-${index}`}
                          key={`${location.lat}-${location.lon}`}
                          onClick={() => selectLocation(location)}
                          className="w-full px-6 py-3 text-left text-white hover:bg-white/10 transition-colors flex items-center gap-3"
                        >
                          <MapPin className="w-4 h-4 text-white/60" />
                          <div>
                            <div className="font-medium">{location.name}</div>
                            <div className="text-sm text-white/60">
                              {location.state && `${location.state}, `}{location.country}
                            </div>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                data-testid="geolocation-button"
                onClick={getCurrentLocation}
                disabled={loading}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full p-3 backdrop-blur-md transition-all disabled:opacity-50"
                title="Use my location"
              >
                <MapPin className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center min-h-[400px]">
            <Loader2 className="w-12 h-12 text-white animate-spin" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-2xl mx-auto bg-red-500/20 backdrop-blur-md border border-red-500/30 rounded-3xl p-6 text-white text-center"
          >
            <p>{error}</p>
          </motion.div>
        )}

        {/* Weather Content */}
        {!loading && !error && currentWeather && forecast && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto space-y-6"
          >
            {/* Current Weather */}
            <CurrentWeather data={currentWeather} />

            {/* Hourly Forecast */}
            <HourlyForecast data={forecast} />

            {/* Temperature Chart */}
            <TemperatureChart data={forecast} />

            {/* 7-Day Forecast */}
            <DailyForecast data={forecast} />
          </motion.div>
        )}
      </div>
    </div>
  );
}