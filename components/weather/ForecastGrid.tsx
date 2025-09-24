'use client';

import { useState } from 'react';

export function ForecastGrid() {
  const [selectedPeriod, setSelectedPeriod] = useState('7');

  const forecastData = [
    { day: 'Thu', high: 24, low: 18, condition: '☀️', precipitation: 10 },
    { day: 'Fri', high: 26, low: 19, condition: '🌤️', precipitation: 0 },
    { day: 'Sat', high: 23, low: 17, condition: '⛅', precipitation: 30 },
    { day: 'Sun', high: 21, low: 15, condition: '🌧️', precipitation: 70 },
    { day: 'Mon', high: 19, low: 13, condition: '🌦️', precipitation: 45 },
    { day: 'Tue', high: 22, low: 16, condition: '☀️', precipitation: 5 },
    { day: 'Wed', high: 25, low: 18, condition: '🌤️', precipitation: 15 },
  ];

  return (
    <div className="bg-white/18 backdrop-blur-25 rounded-panel border border-white/25 shadow-soft overflow-hidden">
      <div className="p-6 border-b border-white/15 bg-white/5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Extended Forecast</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedPeriod('7')}
              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                selectedPeriod === '7'
                  ? 'bg-white/25 text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              7-Day
            </button>
            <button
              onClick={() => setSelectedPeriod('14')}
              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                selectedPeriod === '14'
                  ? 'bg-white/25 text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              14-Day
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-7 gap-2">
          {forecastData.map((day, index) => (
            <div
              key={index}
              className="text-center p-3 rounded-lg bg-white/10 text-white transition-all hover:bg-white/20 hover:transform hover:-translate-y-1"
            >
              <div className="text-xs font-semibold mb-2 opacity-80 uppercase tracking-wider">
                {day.day}
              </div>
              <div className="text-xl mb-2">{day.condition}</div>
              <div className="text-base font-bold mb-1">{day.high}°</div>
              <div className="text-xs opacity-75">{day.precipitation}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}