'use client';

import { useState, useEffect } from 'react';

interface WeatherMapProps {
  onLocationClick: (location: string) => void;
}

export function WeatherMap({ onLocationClick }: WeatherMapProps) {
  const [selectedMode, setSelectedMode] = useState('radar');
  const [selectedTime, setSelectedTime] = useState('0');

  const timeMarkers = [
    { time: '-60', label: '-60m' },
    { time: '-30', label: '-30m' },
    { time: '0', label: 'NOW' },
    { time: '30', label: '+30m' },
    { time: '60', label: '+60m' },
  ];

  return (
    <div className="bg-white/18 backdrop-blur-25 rounded-panel border border-white/25 shadow-soft overflow-hidden">
      <div className="p-6 border-b border-white/15 bg-white/5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Precipitation Radar</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedMode('radar')}
              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                selectedMode === 'radar'
                  ? 'bg-white/25 text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              Radar
            </button>
            <button
              onClick={() => setSelectedMode('satellite')}
              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                selectedMode === 'satellite'
                  ? 'bg-white/25 text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              Satellite
            </button>
            <button
              onClick={() => setSelectedMode('temperature')}
              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                selectedMode === 'temperature'
                  ? 'bg-white/25 text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              Temperature
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="relative w-full h-48 bg-gradient-radial from-blue-400/10 to-transparent rounded-lg overflow-hidden mb-4">
          {/* Radar Center */}
          <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-blue-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 z-10"></div>
          
          {/* Radar Rings */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-15 h-15 border border-blue-500/30 rounded-full animate-ping" style={{ animationDelay: '0s' }}></div>
            <div className="w-30 h-30 border border-blue-500/30 rounded-full animate-ping absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" style={{ animationDelay: '0.5s' }}></div>
            <div className="w-45 h-45 border border-blue-500/30 rounded-full animate-ping absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" style={{ animationDelay: '1s' }}></div>
          </div>

          {/* Precipitation Cells */}
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute w-5 h-5 bg-green-400/60 rounded-full animate-pulse" style={{ top: '30%', left: '20%' }}></div>
            <div className="absolute w-5 h-5 bg-yellow-400/70 rounded-full animate-pulse" style={{ top: '45%', left: '60%' }}></div>
            <div className="absolute w-5 h-5 bg-red-400/80 rounded-full animate-pulse" style={{ top: '70%', left: '40%' }}></div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mb-4">
          <div className="flex items-center gap-2 text-white/80 text-xs">
            <div className="w-3 h-3 bg-green-400/60 rounded-full"></div>
            Light
          </div>
          <div className="flex items-center gap-2 text-white/80 text-xs">
            <div className="w-3 h-3 bg-yellow-400/70 rounded-full"></div>
            Moderate
          </div>
          <div className="flex items-center gap-2 text-white/80 text-xs">
            <div className="w-3 h-3 bg-red-400/80 rounded-full"></div>
            Heavy
          </div>
        </div>

        {/* Timeline */}
        <div className="flex justify-between items-center">
          {timeMarkers.map((marker) => (
            <button
              key={marker.time}
              onClick={() => setSelectedTime(marker.time)}
              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                selectedTime === marker.time
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              {marker.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}