import React from 'react';
import WeatherWidget from './weather-widget';
import CurrencyWidget from './currency-widget';

const TopBar: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 right-0 bg-black bg-opacity-30 backdrop-blur-md z-30 border-b border-gray-600">
      <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <WeatherWidget />
          <CurrencyWidget />
        </div>
        
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="animate-pulse">✨</span>
          <span>Portfolio 3D</span>
          <span className="animate-bounce">🚀</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
