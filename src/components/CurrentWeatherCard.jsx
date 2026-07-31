import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { getWeatherInfo } from '../utils/weatherUtils';

const CurrentWeatherCard = ({ current, location, daily }) => {
  if (!current) return null;
  
  const info = getWeatherInfo(current.weather_code, current.is_day, current.temperature_2m);
  const Icon = info.icon;
  const maxTemp = daily?.temperature_2m_max?.[0] ?? '-';
  const minTemp = daily?.temperature_2m_min?.[0] ?? '-';
  
  return (
    <div className={`relative overflow-hidden rounded-4xl p-6 sm:p-8 shadow-xl transition-all duration-500 group min-h-[250px] flex flex-col justify-center
      bg-linear-to-br ${info.bg} text-white`}>
      
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium opacity-90 mb-2">
            <MapPin size={16} />
            <span className="uppercase tracking-wider text-xs font-bold">
                {location.admin1 ? `${location.admin1}, ` : ''}{location.country}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">{location.name}</h2>
          
          <div className="flex items-center">
             <span className="text-7xl sm:text-8xl font-bold tracking-tighter">{Math.round(current.temperature_2m)}°</span>
          </div>
          <p className="text-xl font-medium opacity-90 flex items-center gap-2 mt-2">
            {info.label}
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">Terasa {Math.round(current.apparent_temperature)}°</span>
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 shrink-0 self-end md:self-center w-full md:w-auto">
          <Icon size={120} className={`drop-shadow-lg ${info.color}`} />
          <div className="flex gap-4 text-sm font-medium bg-black/10 px-6 py-3 rounded-2xl backdrop-blur-sm w-full justify-center md:w-auto">
            <span className="flex items-center gap-1"><ArrowRight size={16} className="-rotate-45" /> H: {Math.round(maxTemp)}°</span>
            <span className="flex items-center gap-1"><ArrowRight size={16} className="rotate-45" /> L: {Math.round(minTemp)}°</span>
          </div>
        </div>
      </div>

      <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
    </div>
  );
};

export default CurrentWeatherCard;
