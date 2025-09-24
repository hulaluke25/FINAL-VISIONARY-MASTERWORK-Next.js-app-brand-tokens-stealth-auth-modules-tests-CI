'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, RefreshCw, Settings, MapPin } from 'lucide-react';
import { CurrentWeather } from './CurrentWeather';
import { ForecastGrid } from './ForecastGrid';
import { WeatherMap } from './WeatherMap';
import { AirQuality } from './AirQuality';

interface WeatherAppProps {
  onAuthTrigger: () => void;
}

export function WeatherApp({ onAuthTrigger }: WeatherAppProps) {
  const [searchValue, setSearchValue] = useState('');
  const [currentCity, setCurrentCity] = useState('New York');
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Stealth authentication triggers
  const stealthTriggers = [
    'TLGT Operations',
    'activate master mode',
    'system override',
    'meteor admin',
    'tlgt secure',
    'admin portal',
    'command center',
  ];

  const handleSearch = useCallback((value: string) => {
    const trimmedValue = value.trim().toLowerCase();
    
    // Check for stealth triggers
    const isTrigger = stealthTriggers.some(trigger => 
      trimmedValue === trigger.toLowerCase() ||
      fuzzyMatch(trimmedValue, trigger.toLowerCase())
    );
    
    if (isTrigger) {
      onAuthTrigger();
      setSearchValue(''); // Clear search
      return;
    }
    
    // Perform normal weather search
    performWeatherSearch(value);
  }, [onAuthTrigger]);

  const fuzzyMatch = (input: string, target: string): boolean => {
    const threshold = 0.8;
    const distance = levenshteinDistance(input, target);
    const similarity = 1 - (distance / Math.max(input.length, target.length));
    return similarity >= threshold;
  };

  const levenshteinDistance = (a: string, b: string): number => {
    const matrix = Array(b.length + 1).fill(null).map(() => Array(a.length + 1).fill(null));
    
    for (let i = 0; i <= a.length; i++) matrix[0][i] = i;
    for (let j = 0; j <= b.length; j++) matrix[j][0] = j;
    
    for (let j = 1; j <= b.length; j++) {
      for (let i = 1; i <= a.length; i++) {
        const substitutionCost = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[j][i] = Math.min(
          matrix[j][i - 1] + 1,
          matrix[j - 1][i] + 1,
          matrix[j - 1][i - 1] + substitutionCost
        );
      }
    }
    
    return matrix[b.length][a.length];
  };

  const performWeatherSearch = async (city: string) => {
    setIsLoading(true);
    try {
      // Simulate weather API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCurrentCity(city);
      // Update weather data
    } catch (error) {
      console.error('Weather search failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600">
      {/* Weather Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <div className="flex items-center space-x-3">
              <motion.div
                className="text-3xl"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                🌤️
              </motion.div>
              <div>
                <h1 className="text-xl font-bold text-white">WeatherApp Pro</h1>
                <p className="text-sm text-white/80">Advanced Weather Intelligence</p>
              </div>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60" />
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch(searchValue)}
                  placeholder="Search locations... (try 'TLGT Operations')"
                  className="w-full pl-10 pr-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
                />
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => performWeatherSearch(currentCity)}
                disabled={isLoading}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
              <button className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Weather Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Current Weather */}
          <div className="lg:col-span-2">
            <CurrentWeather city={currentCity} />
          </div>

          {/* Air Quality */}
          <div>
            <AirQuality />
          </div>

          {/* 7-Day Forecast */}
          <div className="lg:col-span-3">
            <ForecastGrid />
          </div>

          {/* Weather Map */}
          <div className="lg:col-span-3">
            <WeatherMap onLocationClick={handleSearch} />
          </div>
        </div>
      </main>
    </div>
  );
}