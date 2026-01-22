# Weather Forecasting System 🌤️

A beautiful, responsive weather forecasting application that provides real-time weather data and 7-day forecasts with animated backgrounds and glassmorphism UI design.

## ✨ Features

### Core Functionality
- **Real-time Weather Data**: Current weather conditions with temperature, feels-like, humidity, wind speed, and atmospheric pressure
- **7-Day Forecast**: Comprehensive weekly weather predictions with expandable daily cards
- **Hourly Forecast**: Next 24 hours weather updates at 3-hour intervals
- **Temperature Trend Chart**: Visual line chart showing 7-day temperature trends
- **Location Search**: Search for any city worldwide with autocomplete suggestions
- **Geolocation**: Automatic weather detection based on your current location

### UI/UX Design
- **Dynamic Backgrounds**: Weather-adaptive backgrounds that change based on conditions:
  - Clear Day: Bright sunny sky
  - Clear Night: Starry night with mountains
  - Clouds: Overcast cloudy atmosphere
  - Rain/Drizzle: Rainy day scenes with rain animations
  - Snow: Snowy landscape with falling snow animations
  - Fog/Mist: Misty, hazy environments
- **Glassmorphism Design**: Modern frosted glass effect with backdrop blur
- **Weather Animations**: CSS/Canvas animations for rain, snow, clouds, and stars
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Smooth Transitions**: Framer Motion animations for seamless user experience

## 🛠️ Technology Stack

### Backend
- **FastAPI**: Modern Python web framework
- **Motor**: Async MongoDB driver
- **httpx**: Async HTTP client for API calls
- **OpenWeatherMap API**: Weather data provider

### Frontend
- **React**: UI library
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Recharts**: Chart library for temperature trends
- **Lucide React**: Icon library
- **date-fns**: Date formatting utilities

## 📋 Prerequisites

- Python 3.11+
- Node.js 16+
- MongoDB
- OpenWeatherMap API key

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone <repository-url>
cd weather-app
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
# Create .env file with:
MONGO_URL="mongodb://localhost:27017"
DB_NAME="test_database"
CORS_ORIGINS="*"
OPENWEATHER_API_KEY="your_api_key_here"

# Start the backend server
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
yarn install

# Configure environment variables
# Create .env file with:
REACT_APP_BACKEND_URL=http://localhost:8001
WDS_SOCKET_PORT=443

# Start the frontend
yarn start
```

The application will be available at `http://localhost:3000`

## 📱 API Endpoints

### Get Current Weather
```
GET /api/weather/current?city={city_name}
GET /api/weather/current?lat={latitude}&lon={longitude}
```

### Get Weather Forecast
```
GET /api/weather/forecast?city={city_name}
GET /api/weather/forecast?lat={latitude}&lon={longitude}
```

### Search Locations
```
GET /api/weather/search?query={search_query}
```

## 🎨 Design System

### Typography
- **Headings**: Outfit font family
- **Body Text**: Plus Jakarta Sans font family

### Color Palette
- **Glass Background**: rgba(255, 255, 255, 0.1)
- **Glass Border**: rgba(255, 255, 255, 0.15)
- **Text Primary**: #FFFFFF
- **Text Secondary**: rgba(255, 255, 255, 0.7)

### Components
- **WeatherCard**: Glassmorphism cards with backdrop blur
- **SearchBar**: Frosted glass search input with dropdown
- **Button**: Pill-shaped buttons with glass effects
- **Charts**: Minimalist white line charts with custom tooltips

## 📂 Project Structure

```
/app
├── backend/
│   ├── server.py           # FastAPI application
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Backend environment variables
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template with Google Fonts
│   ├── src/
│   │   ├── components/
│   │   │   ├── WeatherDashboard.js    # Main dashboard component
│   │   │   ├── CurrentWeather.js      # Current weather display
│   │   │   ├── HourlyForecast.js      # Hourly forecast cards
│   │   │   ├── DailyForecast.js       # 7-day expandable cards
│   │   │   ├── TemperatureChart.js    # Temperature trend chart
│   │   │   └── WeatherBackground.js   # Dynamic backgrounds & animations
│   │   ├── App.js         # App entry point
│   │   ├── App.css        # Weather animations & effects
│   │   └── index.css      # Global styles with Tailwind
│   ├── package.json       # Node dependencies
│   └── .env              # Frontend environment variables
└── README.md             # This file
```

## 🌟 Key Features Explained

### Expandable Daily Forecast Cards
Click on any day in the 7-day forecast to expand and view detailed information including:
- Humidity percentage
- Wind speed and direction
- Atmospheric pressure
- Weather condition

### Dynamic Weather Backgrounds
Backgrounds automatically change based on current weather:
- **Clear Day**: Sunny blue sky with clouds
- **Clear Night**: Dark starry sky with twinkling stars animation
- **Rain**: Rainy scene with animated raindrops
- **Snow**: Snowy landscape with falling snowflakes
- **Fog**: Misty, low-visibility atmosphere
- **Clouds**: Overcast with animated cloud movements

### Search Functionality
- Type any city name to see autocomplete suggestions
- Results show city name, state (if available), and country
- Click any result to instantly load weather for that location

### Geolocation Button
- Click the location pin icon to use your current location
- Automatically detects coordinates and fetches local weather
- Falls back to default city if permission is denied

## 📊 Weather Data

All weather data is provided by **OpenWeatherMap API**, including:
- Current weather conditions
- 5-day / 3-hour forecast (displayed as 7-day daily forecast)
- Location geocoding for city search
- Weather icons and descriptions

## 🎯 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🧪 Testing

The application has been thoroughly tested:
- ✅ All backend API endpoints
- ✅ Frontend search and location functionality
- ✅ Weather data display and updates
- ✅ Expandable/collapsible daily cards
- ✅ Temperature chart rendering
- ✅ Responsive design on all devices
- ✅ Dynamic backgrounds and animations
- ✅ Error handling for invalid inputs

## 📝 License

This project was created as part of a college project for Weather Forecasting System.

## 👨‍💻 Development

Built with ❤️ using:
- FastAPI for robust backend APIs
- React for dynamic UI components
- Tailwind CSS for modern styling
- Framer Motion for smooth animations
- OpenWeatherMap for accurate weather data

## 🐛 Known Issues

None! The application is fully functional with all features working as expected.

## 🚀 Future Enhancements

- User accounts to save favorite locations
- Weather alerts and notifications
- Historical weather data comparison
- Air quality index display
- Precipitation probability visualization
- Weather radar maps
- Multi-language support
- Temperature unit toggle (Celsius/Fahrenheit)

## 📞 Support

For issues or questions, please refer to your project documentation or contact the development team.

---

**Enjoy exploring the weather! 🌈**
