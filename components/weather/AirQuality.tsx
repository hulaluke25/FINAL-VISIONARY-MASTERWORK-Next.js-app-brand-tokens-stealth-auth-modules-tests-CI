'use client';

import { useState } from 'react';

export function AirQuality() {
  const [aqiData] = useState({
    value: 85,
    status: 'Good',
    description: 'Air quality is satisfactory',
  });

  return (
    <div className="bg-white/18 backdrop-blur-25 rounded-panel border border-white/25 shadow-soft overflow-hidden">
      <div className="p-6 border-b border-white/15 bg-white/5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Weather Alerts</h3>
          <div className="px-3 py-1 bg-green-400/20 text-green-400 text-xs font-bold rounded-md border border-green-400/30">
            All Clear
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* UV Alert */}
        <div className="flex items-start gap-4 p-4 bg-blue-500/5 rounded-lg border-l-4 border-blue-500 mb-4">
          <span className="text-lg">ℹ️</span>
          <div className="flex-1">
            <div className="font-semibold text-white mb-1">UV Index Alert</div>
            <p className="text-white/80 text-sm mb-2">
              High UV levels expected 12-4 PM. Sun protection recommended.
            </p>
            <div className="text-white/60 text-xs">2h ago</div>
          </div>
        </div>

        {/* Air Quality Section */}
        <div className="mt-6">
          <h4 className="text-white font-bold mb-4">Air Quality Index</h4>
          <div className="flex items-center gap-4">
            <div className="relative w-15 h-15">
              <div className="w-full h-full rounded-full bg-gradient-to-r from-green-500 to-yellow-500 p-1">
                <div className="w-full h-full bg-gray-800 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg font-bold">{aqiData.value}</span>
                </div>
              </div>
            </div>
            <div>
              <div className="text-green-400 font-bold mb-1">{aqiData.status}</div>
              <div className="text-white/80 text-sm">{aqiData.description}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}