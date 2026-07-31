import React from 'react';
import { Shirt } from 'lucide-react';
import { getRecommendations } from '../utils/weatherUtils';

const RecommendationCard = ({ weather, isDarkMode, onOpen }) => {
  if (!weather) return null;
  const code = weather.current?.weather_code;
  const maxT = weather.daily?.temperature_2m_max?.[0];
  const currT = weather.current?.temperature_2m;
  
  const { headline, list } = getRecommendations(code, maxT, currT);
  
  return (
    <div className={`p-5 rounded-4xl border transition-colors relative overflow-hidden flex flex-col justify-between h-full
      ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-100 shadow-sm'}`}>
      
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-bold flex items-center gap-2 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
            <Shirt size={20} className="text-blue-500" /> Saran Pakaian
          </h3>
        </div>

        <div className={`p-4 rounded-xl mb-4 ${isDarkMode ? 'bg-blue-500/10 text-blue-200' : 'bg-blue-50 text-blue-700'}`}>
          <p className="font-bold text-sm leading-relaxed">"{headline}"</p>
        </div>

        <div className="space-y-3">
          {list.slice(0, 3).map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 text-sm">
              <div className={`p-1.5 rounded-full shrink-0 ${item.type === 'important' ? 'bg-red-100 text-red-500' : 'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400'}`}>
                <item.icon size={16} />
              </div>
              <span className={`${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={onOpen}
        className={`w-full mt-4 py-2 rounded-xl text-sm font-bold transition
        ${isDarkMode ? 'bg-slate-700 hover:bg-slate-600 text-slate-200' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}
      >
        Lihat Detail ({list.length})
      </button>
    </div>
  );
};

export default RecommendationCard;
