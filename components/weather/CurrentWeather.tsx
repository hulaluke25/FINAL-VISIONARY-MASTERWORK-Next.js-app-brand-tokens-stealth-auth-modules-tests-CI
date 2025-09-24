'use client';

import { useState, useEffect } from 'react';

interface CurrentWeatherProps {
  city: string;
}

export function CurrentWeather({ city }: CurrentWeatherProps) {
  const [weatherData, setWeatherData] = useState({
    temperature: 22,
    condition: 'Partly Cloudy',
    humidity: 65,
    wind: 12,
    pressure: 1013,
    visibility: 10,
    feelsLike: 25,
  });

  useEffect(() => {
    // Simulate weather data based on city
    const weatherConditions = {
      'New York': { temperature: 22, condition: 'Partly Cloudy', humidity: 65, wind: 12, pressure: 1013, visibility: 10, feelsLike: 25 },
      'London': { temperature: 15, condition: 'Rainy', humidity: 80, wind: 8, pressure: 1009, visibility: 6, feelsLike: 18 },
      'Tokyo': { temperature: 28, condition: 'Sunny', humidity: 45, wind: 5, pressure: 1015, visibility: 15, feelsLike: 30 },
      'Sydney': { temperature: 25, condition: 'Clear', humidity: 55, wind: 10, pressure: 1012, visibility: 12, feelsLike: 27 },
    };

    const data = weatherConditions[city as keyof typeof weatherConditions] || weatherConditions['New York'];
    setWeatherData(data);
  }, [city]);

  return (
    <div className="bg-white/18 backdrop-blur-25 rounded-panel border border-white/25 shadow-soft overflow-hidden">
      <div className="p-6 border-b border-white/15 bg-white/5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Current Conditions</h3>
          <div className="flex items-center gap-2 text-green-400 text-xs font-bold uppercase tracking-wider">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            LIVE
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-white mb-2">{city}</h2>
          <p className="text-white/85 text-base mb-1">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
          <div className="text-white/65 text-sm font-mono">
            {city === 'New York' ? '40.7128°N, 74.0060°W' : 
             city === 'London' ? '51.5074°N, 0.1278°W' :
             city === 'Tokyo' ? '35.6762°N, 139.6503°E' :
             city === 'Sydney' ? '33.8688°S, 151.2093°E' : 'Coordinates'}
          </div>
        </div>

        <div className="text-center mb-6">
          <div className="text-6xl font-light text-white mb-2">
            {weatherData.temperature}°C
          </div>
          <div className="text-white/75 text-sm mb-1">
            Feels like {weatherData.feelsLike}°C
          </div>
          <div className="text-white/95 text-lg font-semibold">
            {weatherData.condition}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-10">
            <div className="text-2xl mb-2">💧</div>
            <div className="text-lg font-bold text-white mb-1">{weatherData.humidity}%</div>
            <div className="text-xs text-white/75 uppercase tracking-wider">Humidity</div>
          </div>
          <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-10">
            <div className="text-2xl mb-2">💨</div>
            <div className="text-lg font-bold text-white mb-1">{weatherData.wind} km/h</div>
            <div className="text-xs text-white/75 uppercase tracking-wider">Wind Speed</div>
          </div>
          <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-10">
            <div className="text-2xl mb-2">📊</div>
            <div className="text-lg font-bold text-white mb-1">{weatherData.pressure} hPa</div>
            <div className="text-xs text-white/75 uppercase tracking-wider">Pressure</div>
          </div>
          <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-10">
            <div className="text-2xl mb-2">👁️</div>
            <div className="text-lg font-bold text-white mb-1">{weatherData.visibility} km</div>
            <div className="text-xs text-white/75 uppercase tracking-wider">Visibility</div>
          </div>
        </div>
      </div>
    </div>
  );
}