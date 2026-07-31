import React from 'react';
import { Calendar } from 'lucide-react';
import { getWeatherInfo } from '../utils/weatherUtils';
import { formatDate } from '../utils/dateUtils';

const WeeklyList = ({ daily, isDarkMode }) => {
  if (!daily || !daily.time) return null;
  return (
    <div className={`p-5 rounded-4xl border h-full flex flex-col
      ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-100 shadow-sm'}`}>
      <h3 className={`font-bold mb-4 flex items-center gap-2 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
        <Calendar size={20} className="text-blue-500" /> 7 Hari Kedepan
      </h3>
      <div className="flex-1 overflow-y-auto pr-2 space-y-1 custom-scrollbar max-h-[400px]">
        {daily.time.map((t, i) => {
          const info = getWeatherInfo(daily.weather_code?.[i], 1, daily.temperature_2m_max?.[i]);
          const Icon = info.icon;
          return (
            <div key={i} className={`flex items-center justify-between p-3 rounded-xl transition-colors
              ${isDarkMode ? 'hover:bg-slate-700/50' : 'hover:bg-slate-50'}`}>
              <span className={`w-28 text-sm font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {i === 0 ? 'Hari ini' : formatDate(t)}
              </span>
              <div className="flex items-center gap-2 flex-1 justify-center">
                <Icon size={20} className={info.color} />
                <span className={`text-xs truncate w-20 hidden sm:block ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{info.label}</span>
              </div>
              <div className="text-sm font-mono w-24 text-right">
                <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{Math.round(daily.temperature_2m_max?.[i] ?? 0)}°</span>
                <span className={`ml-2 ${isDarkMode ? 'text-slate-600' : 'text-slate-400'}`}>{Math.round(daily.temperature_2m_min?.[i] ?? 0)}°</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default WeeklyList;
