from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import httpx

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# OpenWeatherMap API Key
OPENWEATHER_API_KEY = os.environ.get('OPENWEATHER_API_KEY')
OPENWEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5"
OPENWEATHER_GEO_URL = "https://api.openweathermap.org/geo/1.0"

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Weather Data Models
class WeatherCondition(BaseModel):
    main: str
    description: str
    icon: str

class MainWeather(BaseModel):
    temp: float
    feels_like: float
    temp_min: float
    temp_max: float
    pressure: int
    humidity: int

class Wind(BaseModel):
    speed: float
    deg: int

class CurrentWeatherResponse(BaseModel):
    weather: List[WeatherCondition]
    main: MainWeather
    wind: Wind
    dt: int
    name: str
    timezone: int

class ForecastItem(BaseModel):
    dt: int
    main: MainWeather
    weather: List[WeatherCondition]
    wind: Wind
    dt_txt: str

class ForecastResponse(BaseModel):
    list: List[ForecastItem]
    city: dict

class LocationResponse(BaseModel):
    name: str
    lat: float
    lon: float
    country: str
    state: Optional[str] = None

# Routes
@api_router.get("/")
async def root():
    return {"message": "Weather Forecasting API"}

@api_router.get("/weather/current")
async def get_current_weather(
    lat: Optional[float] = None,
    lon: Optional[float] = None,
    city: Optional[str] = None
):
    """Get current weather data by coordinates or city name"""
    if not OPENWEATHER_API_KEY:
        raise HTTPException(status_code=500, detail="OpenWeather API key not configured")
    
    try:
        async with httpx.AsyncClient() as client:
            # If city is provided, get coordinates first
            if city and not (lat and lon):
                geo_url = f"{OPENWEATHER_GEO_URL}/direct"
                geo_params = {
                    "q": city,
                    "limit": 1,
                    "appid": OPENWEATHER_API_KEY
                }
                geo_response = await client.get(geo_url, params=geo_params)
                geo_data = geo_response.json()
                
                if not geo_data:
                    raise HTTPException(status_code=404, detail="City not found")
                
                lat = geo_data[0]["lat"]
                lon = geo_data[0]["lon"]
            
            if not (lat and lon):
                raise HTTPException(status_code=400, detail="Either coordinates or city name required")
            
            # Get current weather
            weather_url = f"{OPENWEATHER_BASE_URL}/weather"
            params = {
                "lat": lat,
                "lon": lon,
                "appid": OPENWEATHER_API_KEY,
                "units": "metric"
            }
            
            response = await client.get(weather_url, params=params)
            response.raise_for_status()
            return response.json()
            
    except httpx.HTTPError as e:
        logging.error(f"Weather API error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch weather data")

@api_router.get("/weather/forecast")
async def get_weather_forecast(
    lat: Optional[float] = None,
    lon: Optional[float] = None,
    city: Optional[str] = None
):
    """Get 5-day weather forecast (3-hour intervals)"""
    if not OPENWEATHER_API_KEY:
        raise HTTPException(status_code=500, detail="OpenWeather API key not configured")
    
    try:
        async with httpx.AsyncClient() as client:
            # If city is provided, get coordinates first
            if city and not (lat and lon):
                geo_url = f"{OPENWEATHER_GEO_URL}/direct"
                geo_params = {
                    "q": city,
                    "limit": 1,
                    "appid": OPENWEATHER_API_KEY
                }
                geo_response = await client.get(geo_url, params=geo_params)
                geo_data = geo_response.json()
                
                if not geo_data:
                    raise HTTPException(status_code=404, detail="City not found")
                
                lat = geo_data[0]["lat"]
                lon = geo_data[0]["lon"]
            
            if not (lat and lon):
                raise HTTPException(status_code=400, detail="Either coordinates or city name required")
            
            # Get forecast
            forecast_url = f"{OPENWEATHER_BASE_URL}/forecast"
            params = {
                "lat": lat,
                "lon": lon,
                "appid": OPENWEATHER_API_KEY,
                "units": "metric"
            }
            
            response = await client.get(forecast_url, params=params)
            response.raise_for_status()
            return response.json()
            
    except httpx.HTTPError as e:
        logging.error(f"Forecast API error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch forecast data")

@api_router.get("/weather/search")
async def search_locations(query: str):
    """Search for locations by name"""
    if not OPENWEATHER_API_KEY:
        raise HTTPException(status_code=500, detail="OpenWeather API key not configured")
    
    try:
        async with httpx.AsyncClient() as client:
            geo_url = f"{OPENWEATHER_GEO_URL}/direct"
            params = {
                "q": query,
                "limit": 5,
                "appid": OPENWEATHER_API_KEY
            }
            
            response = await client.get(geo_url, params=params)
            response.raise_for_status()
            return response.json()
            
    except httpx.HTTPError as e:
        logging.error(f"Location search error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to search locations")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()