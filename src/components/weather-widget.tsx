import React, { useState, useEffect } from 'react';

interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  wind: number;
  city: string;
  country: string;
}

interface Location {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

const WeatherWidget: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState<Location>({
    name: 'Ho Chi Minh City',
    country: 'VN',
    lat: 10.8231,
    lon: 106.6297
  });
  const [showLocationSelect, setShowLocationSelect] = useState(false);
  const [showForecast, setShowForecast] = useState(false);

  const popularCities: Location[] = [
    { name: 'Ho Chi Minh City', country: 'VN', lat: 10.8231, lon: 106.6297 },
    { name: 'Hanoi', country: 'VN', lat: 21.0285, lon: 105.8542 },
    { name: 'Da Nang', country: 'VN', lat: 16.0544, lon: 108.2022 },
    { name: 'Bangkok', country: 'TH', lat: 13.7563, lon: 100.5018 },
    { name: 'Singapore', country: 'SG', lat: 1.3521, lon: 103.8198 },
    { name: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503 },
    { name: 'Seoul', country: 'KR', lat: 37.5665, lon: 126.9780 },
    { name: 'New York', country: 'US', lat: 40.7128, lon: -74.0060 },
    { name: 'London', country: 'GB', lat: 51.5074, lon: -0.1278 },
    { name: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522 }
  ];

  const fetchWeatherData = async (location: Location) => {
    setLoading(true);
    try {
      // Using OpenWeatherMap API (you need to get a free API key from openweathermap.org)
      // For demo purposes, I'll use mock data but show how to integrate real API
      const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your actual API key
      
      // Real API call (uncomment when you have API key):
      // const response = await fetch(
      //   `https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&appid=${API_KEY}&units=metric`
      // );
      // const data = await response.json();
      
      // Mock data for demo
      const mockWeather: WeatherData = {
        temp: Math.floor(Math.random() * 15) + 20, // Random temp between 20-35
        condition: ['Sunny', 'Cloudy', 'Rainy', 'Clear'][Math.floor(Math.random() * 4)],
        humidity: Math.floor(Math.random() * 30) + 60,
        wind: Math.floor(Math.random() * 20) + 5,
        city: location.name,
        country: location.country
      };

      setTimeout(() => {
        setWeather(mockWeather);
        setLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching weather:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData(selectedLocation);
  }, [selectedLocation]);

  const getWeatherIcon = () => {
    if (!weather) return <span className="text-gray-400">☁️</span>;
    
    switch (weather.condition.toLowerCase()) {
      case 'sunny':
      case 'clear':
        return <span className="text-yellow-400">☀️</span>;
      case 'rainy':
      case 'rain':
        return <span className="text-blue-400">🌧️</span>;
      default:
        return <span className="text-gray-400">☁️</span>;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <div className="animate-pulse bg-gray-600 w-5 h-5 rounded"></div>
        <span className="animate-pulse text-gray-400">Loading...</span>
      </div>
    );
  }

  const getForecastData = () => {
    const days = ['Hôm nay', 'Ngày mai', 'Thứ 3', 'Thứ 4', 'Thứ 5'];
    return days.map((day, index) => ({
      day,
      temp: Math.floor(Math.random() * 10) + 25,
      condition: ['Sunny', 'Cloudy', 'Rainy', 'Clear'][Math.floor(Math.random() * 4)],
      icon: ['☀️', '☁️', '🌧️', '🌤️'][Math.floor(Math.random() * 4)]
    }));
  };

  return (
    <div className="relative">
      <div 
        className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-800 px-2 py-1 rounded transition"
        onClick={() => setShowLocationSelect(!showLocationSelect)}
      >
        {getWeatherIcon()}
        <span className="font-semibold text-white">{weather?.temp}°C</span>
        <div className="flex items-center gap-1 text-gray-300">
          <span className="text-xs">📍</span>
          <span className="text-xs">{weather?.city}</span>
          <span className="text-xs">▼</span>
        </div>
      </div>

      {/* Forecast Button */}
      <button
        onClick={() => setShowForecast(!showForecast)}
        className="absolute -bottom-8 left-0 text-xs text-blue-400 hover:text-blue-300 transition-colors bg-gray-800 px-2 py-1 rounded"
        title="Xem dự báo 5 ngày"
      >
        📅 Dự báo 5 ngày
      </button>

      {/* Location Dropdown */}
      {showLocationSelect && (
        <div className="absolute top-full left-0 mt-1 bg-gray-800 border border-gray-600 rounded-lg shadow-lg z-50 min-w-48 max-h-60 overflow-y-auto">
          <div className="p-2">
            <div className="text-xs text-gray-400 mb-2 px-2">Chọn thành phố:</div>
            {popularCities.map((city, index) => (
              <div
                key={index}
                className="flex items-center justify-between px-2 py-2 hover:bg-gray-700 rounded cursor-pointer transition"
                onClick={() => {
                  setSelectedLocation(city);
                  setShowLocationSelect(false);
                }}
              >
                <div>
                  <span className="text-white text-sm">{city.name}</span>
                  <span className="text-gray-400 text-xs ml-2">{city.country}</span>
                </div>
                {selectedLocation.name === city.name && (
                  <span className="text-green-400">✓</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Forecast Modal */}
      {showForecast && (
        <div className="absolute top-full left-0 mt-12 bg-gray-800 border border-gray-600 rounded-lg shadow-lg z-50 min-w-64 p-4">
          <div className="flex justify-between items-center mb-3">
            <h4 className="text-white font-semibold">Dự báo 5 ngày</h4>
            <button
              onClick={() => setShowForecast(false)}
              className="text-gray-400 hover:text-white"
            >
              ×
            </button>
          </div>
          <div className="space-y-2">
            {getForecastData().map((forecast, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{forecast.icon}</span>
                  <span className="text-white text-sm">{forecast.day}</span>
                </div>
                <div className="text-right">
                  <span className="text-white font-semibold">{forecast.temp}°C</span>
                  <div className="text-gray-400 text-xs">{forecast.condition}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;
